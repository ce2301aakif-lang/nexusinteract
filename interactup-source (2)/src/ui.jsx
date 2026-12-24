import React, { useEffect, useRef, useState } from 'react';
import { LuArrowRight, LuArrowUpRight, LuMoon, LuSun, LuMenu, LuX, LuChevronDown, LuImage } from 'react-icons/lu';
import { LINKS, PHOTOS } from './data';
import { transition } from './motion';

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useRoute() {
  const read = () => location.hash.slice(1) || '/';
  const [path, set] = useState(read);
  useEffect(() => {
    const on = () => transition('page', () => { set(read()); window.scrollTo({ top: 0, behavior: 'instant' }); });
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return path;
}

export function Btn({ to, href, children, kind = 'solid', ...p }) {
  const external = !!href;
  const inner = <><span>{children}</span>{external ? <LuArrowUpRight aria-hidden /> : <LuArrowRight aria-hidden />}</>;
  const cls = `btn ${kind}`;
  if (to) return <a className={cls} href={'#' + to} {...p}>{inner}</a>;
  if (href) return <a className={cls} href={href} target="_blank" rel="noreferrer" {...p}>{inner}</a>;
  return <button type="button" className={cls} {...p}>{inner}</button>;
}

export function Reveal({ children, as: T = 'div', className = '', delay = 0, ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <T ref={ref} className={`reveal ${className}`} style={{ '--d': delay + 'ms' }} {...p}>{children}</T>;
}

export const Words = ({ text, start = 0 }) => text.split(' ').map((w, i) => (
  <React.Fragment key={i}><span className="word"><span style={{ '--i': i + start }}>{w}</span></span> </React.Fragment>
));

export function Head({ title, lead, children }) {
  return (
    <Reveal className="head">
      <h2><Words text={title} /></h2>
      <div>{lead && <p>{lead}</p>}{children}</div>
    </Reveal>
  );
}

export function Img({ name, className = '', sizes = '(max-width: 760px) 100vw, 50vw', eager }) {
  const [src, alt] = PHOTOS[name];
  const [bad, setBad] = useState(false);
  const url = w => `${src}?auto=format&fit=max&w=${w}&q=80`;
  return (
    <span className={`img ${className}`}>
      {bad
        ? <span className="img-missing" role="img" aria-label={alt}><LuImage aria-hidden /><small>{alt}</small></span>
        : <img ref={el => el?.complete && el.naturalWidth && el.classList.add('loaded')} src={url(900)} srcSet={`${url(480)} 480w, ${url(900)} 900w, ${url(1600)} 1600w, ${url(2400)} 2400w`} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setBad(true)} onLoad={e => e.target.classList.add('loaded')} />}
    </span>
  );
}

export function Stat({ n, suffix, label }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reduced()) { setV(n); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = t => { const k = Math.max(0, Math.min(1, (t - t0) / 1600)); setV(Math.round(n * (1 - (1 - k) ** 4))); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [n]);
  return <div className="stat" ref={ref}><b aria-label={n + suffix}>{v.toLocaleString('en-IN')}{suffix}</b><span>{label}</span></div>;
}

export function Filters({ options, value, onChange, label }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map(o => <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}>{o}</button>)}
    </div>
  );
}

export function Modal({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; if (!d.open) d.showModal(); }, []);
  const close = () => {
    const d = ref.current;
    if (reduced()) return d.close();
    d.classList.add('closing');
    setTimeout(() => d.open && d.close(), 220);
  };
  return (
    <dialog ref={ref} onClose={onClose} onCancel={e => { e.preventDefault(); close(); }} onClick={e => e.target === ref.current && close()} aria-label={title}>
      <div className="modal">
        <button type="button" className="icon-btn close" onClick={close} aria-label="Close"><LuX /></button>
        {children}
      </div>
    </dialog>
  );
}

// No backend: the form composes a message the visitor reviews and sends from WhatsApp.
export function Inquiry({ kind, fields }) {
  const [msg, setMsg] = useState('');
  const [copied, setCopied] = useState('');
  const submit = e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setMsg([`InteractUp ${kind} enquiry`, ...fields.map(f => `${f}: ${data.get(f)}`), `Message: ${data.get('Message')}`].join('\n'));
    setCopied('');
  };
  const copy = () => navigator.clipboard?.writeText(msg).then(() => setCopied('Copied'), () => setCopied('Select the text to copy it'))
    ?? setCopied('Select the text to copy it');
  return (
    <form className="form" onSubmit={submit} onChange={() => setMsg('')}>
      {fields.map(f => (
        <label key={f} className="fl"><input name={f} required placeholder=" " type={/email/i.test(f) ? 'email' : /phone/i.test(f) ? 'tel' : 'text'} /><span>{f}</span></label>
      ))}
      <label className="wide fl"><textarea name="Message" rows="4" required placeholder=" " /><span>Message</span></label>
      <div className="wide"><button className="btn solid" type="submit"><span>Prepare enquiry</span><LuArrowRight aria-hidden /></button></div>
      {msg && (
        <div className="wide ready" role="status">
          <p><strong>Not sent yet.</strong> Open WhatsApp and press send, or copy the text.</p>
          <pre>{msg}</pre>
          <div className="row">
            <Btn href={`https://wa.me/${LINKS.whatsapp}?text=${encodeURIComponent(msg)}`}>Open WhatsApp</Btn>
            <button type="button" className="btn ghost" onClick={copy}>{copied || 'Copy text'}</button>
          </div>
        </div>
      )}
    </form>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    transition('theme', () => { document.documentElement.dataset.theme = next; try { localStorage.setItem('iu-theme', next); } catch {} setTheme(next); });
  };
  return (
    <button type="button" className="theme" role="switch" aria-checked={theme === 'dark'} aria-label="Dark theme" onClick={flip}>
      <LuSun aria-hidden /><LuMoon aria-hidden /><i />
    </button>
  );
}

const NAV = [['Home', '/'], ['About', '/about'], ['Initiatives', '/initiatives'], ['Opportunities', '/opportunities'],
  ['Partner', [['For Colleges', '/colleges'], ['For Partners', '/partners']]],
  ['Community', [['Community', '/community'], ['Find Your Circle', '/find'], ['Speaker Booth', '/booth']]],
  ['Contact', '/contact']];

export const Brand = () => {
  const [bad, setBad] = useState(false);
  return <a className="brand" href="#/" aria-label="InteractUp home">{!bad && <img src={LINKS.logo} alt="" onError={() => setBad(true)} />}<span>Interact<em>Up</em></span></a>;
};

export function Nav({ path }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(null);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 20);
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  // one indicator that glides between navigation items
  const menu = useRef(null), ink = useRef(null);
  const glide = el => {
    const i = ink.current; if (!i) return;
    el ||= menu.current.querySelector(':scope > [aria-current], :scope > .drop > .active');
    if (!el) { i.style.opacity = 0; return; }
    const r = el.getBoundingClientRect(), box = menu.current.getBoundingClientRect();
    i.style.opacity = 1; i.style.width = '100px'; i.style.transform = `translateX(${r.left - box.left}px) scaleX(${r.width / 100})`;
  };
  useEffect(() => {
    const t = setTimeout(glide, 60), on = () => glide();
    addEventListener('resize', on); document.fonts?.ready.then(on);
    return () => { clearTimeout(t); removeEventListener('resize', on); };
  }, [path]);
  useEffect(() => { setOpen(false); setDrop(null); }, [path]);
  useEffect(() => {
    const key = e => { if (e.key === 'Escape') { setOpen(false); setDrop(null); } };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const link = ([l, to]) => <a key={to} href={'#' + to} aria-current={path === to ? 'page' : undefined} onClick={() => { setOpen(false); setDrop(null); }}>{l}</a>;
  return (
    <header className={`nav ${solid || open ? 'solid-nav' : ''}`}>
      <div className="progress" aria-hidden />
      <div className="nav-in">
        <Brand />
        <nav id="menu" ref={menu} className={open ? 'open' : ''} aria-label="Main"
          onPointerOver={e => { const el = e.target.closest('nav > a:not(.btn), .drop > button'); if (el) glide(el); }} onPointerLeave={() => glide()}>
          <i className="ink" ref={ink} aria-hidden />
          {NAV.map(([label, to]) => Array.isArray(to) ? (
            <div key={label} className={`drop ${drop === label ? 'show' : ''}`}
              onBlur={e => !e.currentTarget.contains(e.relatedTarget) && setDrop(null)}>
              <button type="button" aria-expanded={drop === label} className={to.some(x => x[1] === path) ? 'active' : ''} onClick={() => setDrop(drop === label ? null : label)}>{label}<LuChevronDown aria-hidden /></button>
              <div>{to.map(link)}</div>
            </div>
          ) : link([label, to]))}
          <a className="btn solid menu-cta" href={LINKS.community} target="_blank" rel="noreferrer">Join InteractUp</a>
        </nav>
        <div className="nav-end">
          <ThemeToggle />
          <a className="btn solid join" href={LINKS.community} target="_blank" rel="noreferrer">Join InteractUp</a>
          <button type="button" className="icon-btn burger" aria-controls="menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <LuX /> : <LuMenu />}</button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const col = (h, items) => <div><h3>{h}</h3>{items.map(([l, u]) => <a key={l} href={u.startsWith('/') ? '#' + u : u} {...(u.startsWith('/') ? {} : { target: '_blank', rel: 'noreferrer' })}>{l}</a>)}</div>;
  return (
    <footer>
      <div className="wrap">
        <p className="foot-line">Start before you feel ready.</p>
        <div className="foot-grid">
          <div><Brand /><p>A free global public speaking and leadership community for students, working professionals and founders.</p></div>
          {col('Explore', [['About', '/about'], ['Community', '/community'], ['Contact', '/contact'], ['Speaker Booth', '/booth']])}
          {col('Initiatives', [['All initiatives', '/initiatives'], ['Find Your Circle', '/find'], ['Opportunities', '/opportunities']])}
          {col('Partner', [['For Colleges', '/colleges'], ['For Partners', '/partners'], ['Immersion programme', LINKS.immersion]])}
          {col('Connect', [['WhatsApp community', LINKS.community], ['Partnership line +91 83838 48516', 'https://wa.me/' + LINKS.whatsapp], ['LinkedIn', LINKS.linkedin], ['Instagram', LINKS.instagram]])}
        </div>
        <small>© {new Date().getFullYear()} InteractUp. Redesign concept for the NEXUS National Hackathon; the official site is <a href={LINKS.site} target="_blank" rel="noreferrer">interactup.in</a>. Photographs are illustrative stock images from Unsplash, not InteractUp members or events.</small>
      </div>
    </footer>
  );
}
