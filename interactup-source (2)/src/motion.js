// The motion engine: one scroll loop and one pointer listener for the whole site.
// Scroll values are eased toward their target so linked effects glide; native scrolling is never altered.
import { useEffect } from 'react';
import { flushSync } from 'react-dom';

const clamp = v => Math.max(0, Math.min(1, v));
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Runs a state change inside a View Transition. `kind` selects the CSS choreography.
export function transition(kind, change) {
  if (!document.startViewTransition || still()) return change();
  const root = document.documentElement;
  root.dataset.vt = kind;
  const t = document.startViewTransition(() => flushSync(change));
  t.finished.finally(() => { if (root.dataset.vt === kind) delete root.dataset.vt; }).catch(() => {});
  t.ready.catch(() => {});
}

const TILT = '.panel-x > .img, .projects .img, .people > div > div, .dir button, .preview, .mosaic .img';

export function useMotion(key) {
  useEffect(() => {
    const fine = matchMedia('(pointer: fine)').matches && !still();
    const bar = document.querySelector('.progress');
    const items = [...document.querySelectorAll('[data-scroll]')].map(el => ({ el, p: null }));
    let raf = 0;
    const frame = () => {
      raf = 0;
      let moving = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      // read everything first, then write, to avoid layout thrash
      const reads = items.map(it => {
        const r = it.el.getBoundingClientRect(), track = it.el.querySelector('.track');
        const target = clamp(it.el.dataset.scroll === 'pin' ? -r.top / Math.max(1, r.height - innerHeight) : (innerHeight - r.top) / (innerHeight + r.height));
        return { it, target, shift: track ? Math.max(0, track.scrollWidth - track.parentElement.clientWidth) : null };
      });
      reads.forEach(({ it, target, shift }) => {
        const next = it.p === null || still() || Math.abs(target - it.p) < .0006 ? target : it.p + (target - it.p) * .13;
        if (next !== target) moving = true;
        if (next !== it.p) it.el.style.setProperty('--p', next.toFixed(4));
        it.p = next;
        if (shift !== null) it.el.style.setProperty('--shift', shift + 'px');
        const steps = +it.el.dataset.steps;
        if (steps) it.el.dataset.step = Math.min(steps - 1, Math.floor(target * steps));
      });
      if (moving) queue();
    };
    const queue = () => { raf ||= requestAnimationFrame(frame); };

    let magnet = null, tilted = null;
    const release = el => { if (el) ['translate', '--rx', '--ry'].forEach(p => el.style.removeProperty(p)); };
    const move = e => {
      const halo = document.querySelector('.halo');
      if (halo) halo.style.translate = `${e.clientX}px ${e.clientY}px`;
      const stage = document.querySelector('.stage');
      if (stage) { stage.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3)); stage.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3)); }
      const b = e.target.closest?.('.btn') || null;
      if (magnet !== b) release(magnet);
      magnet = b;
      if (b) { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .14}px ${(e.clientY - r.top - r.height / 2) * .24}px`; }
      const c = e.target.closest?.(TILT) || null;
      if (tilted !== c) release(tilted);
      tilted = c;
      if (c) {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        const max = r.width > 500 ? 3 : 6;
        c.style.setProperty('--rx', ((.5 - y) * max).toFixed(2) + 'deg');
        c.style.setProperty('--ry', ((x - .5) * max).toFixed(2) + 'deg');
        c.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        c.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      }
    };
    // Keyboard users: scroll the pinned track so the focused panel is on screen.
    const focus = e => {
      const panel = e.target.closest?.('.panel-x');
      const sec = panel?.closest('[data-scroll=pin]');
      if (!sec || innerWidth < 900 || still() || !e.target.matches(':focus-visible')) return;
      const all = [...sec.querySelectorAll('.panel-x')];
      panel.closest('.pin').scrollLeft = 0;
      scrollTo({ top: sec.offsetTop + (all.indexOf(panel) / (all.length - 1)) * (sec.offsetHeight - innerHeight), behavior: 'instant' });
    };
    const ro = new ResizeObserver(queue); ro.observe(document.body);
    addEventListener('scroll', queue, { passive: true });
    addEventListener('focusin', focus);
    if (fine) addEventListener('pointermove', move, { passive: true });
    queue();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); release(magnet); release(tilted); removeEventListener('scroll', queue); removeEventListener('focusin', focus); removeEventListener('pointermove', move); };
  }, [key]);
}
