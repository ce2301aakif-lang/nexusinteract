import React, { useEffect, useRef, useState } from 'react';
import { LuMic, LuSquare, LuRotateCcw, LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { TOPICS, INITIATIVES, LINKS, PHOTOS } from './data';
import { Btn, Img, Modal, Filters, reduced } from './ui';
import { transition } from './motion';

// Signature 3D piece: a projected orbital network on canvas (no 3D library).
export function Orbit() {
  const wrap = useRef(null), canvas = useRef(null), tags = useRef([]);
  const hubs = [['Students', '/initiatives'], ['Colleges', '/colleges'], ['Professionals', '/community'], ['Entrepreneurs', '/opportunities']];
  useEffect(() => {
    const box = wrap.current, c = canvas.current, ctx = c.getContext('2d');
    const N = innerWidth < 700 ? 80 : 150;
    const dots = Array.from({ length: N }, (_, i) => {
      const y = 1 - (2 * (i + .5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const links = [];
    dots.forEach((p, i) => dots.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < (N < 100 ? .48 : .36)) links.push([i, j]); }));
    const hubPts = [[.2, .17], [.82, .34], [.74, .82], [.24, .69]];
    let size = 0, raf = 0, angle = .4, tx = 0, ty = 0, px = 0, py = 0, visible = true, ink, accent, card, spin = 0, drag = null, tick = 0;
    const colors = () => { const s = getComputedStyle(document.documentElement); ink = s.getPropertyValue('--ink'); accent = s.getPropertyValue('--accent'); card = s.getPropertyValue('--card'); };
    const resize = () => { size = box.clientWidth; const d = Math.min(devicePixelRatio || 1, 2); c.width = c.height = size * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const project = ([x, y, z], R) => {
      const a = angle + px * .5, t = .32 + py * .3 + Math.sin(tick * .007) * .05;
      const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = z * Math.cos(a) - x * Math.sin(a);
      const y1 = y * Math.cos(t) - z1 * Math.sin(t), z2 = y * Math.sin(t) + z1 * Math.cos(t);
      const k = 3.2 / (3.2 - z2);
      return [size / 2 + x1 * R * k, size / 2 + y1 * R * k, z2, k];
    };
    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      const e = reduced() ? 1 : 1 - (1 - Math.min(1, tick / 110)) ** 4;
      const R = size * .31 * (.55 + .45 * e) * (1 + Math.sin(tick * .011) * .018), P = dots.map(p => project(p, R)), h = size / 2;
      const lit = ctx.createRadialGradient(h - R * .45, h - R * .55, R * .05, h, h, R * 1.08);
      lit.addColorStop(0, card); lit.addColorStop(.72, card); lit.addColorStop(1, accent);
      ctx.globalAlpha = .82; ctx.fillStyle = lit; ctx.beginPath(); ctx.arc(h, h, R * 1.04, 0, 7); ctx.fill();
      ctx.strokeStyle = accent; ctx.lineWidth = .7;
      links.forEach(([i, j]) => { ctx.globalAlpha = .08 + Math.max(0, P[i][2] + 1) * .18; ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke(); });
      ctx.fillStyle = ink;
      P.forEach(([x, y, z, k]) => { ctx.globalAlpha = .2 + (z + 1) * .35; ctx.beginPath(); ctx.arc(x, y, 1.6 * k, 0, 7); ctx.fill(); });
      // light travelling along the connections
      ctx.fillStyle = accent;
      for (let n = 0; n < 14; n++) {
        const [i, j] = links[(n * 37) % links.length], t = (tick * .006 + n / 14) % 1;
        const x = P[i][0] + (P[j][0] - P[i][0]) * t, y = P[i][1] + (P[j][1] - P[i][1]) * t;
        ctx.globalAlpha = Math.sin(t * Math.PI) * (P[i][2] > 0 ? 1 : .25);
        ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill();
      }
      [[1.32, 1.15], [1.45, -.5]].forEach(([r, tilt]) => {
        ctx.globalAlpha = .35; ctx.beginPath();
        for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832; const [x, y] = project([Math.cos(a) * r, Math.sin(a) * r * Math.sin(tilt), Math.sin(a) * r * Math.cos(tilt)], R); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      });
      hubPts.forEach((p, i) => {
        // labels keep fixed, collision-free places; only a slight float
        const x = p[0] * size, y = p[1] * size + Math.sin(tick * .016 + i * 1.7) * 4, z = 1, el = tags.current[i];
        if (el) { const w = el.offsetWidth / 2; el.style.transform = `translate(${Math.min(size - w, Math.max(w, x))}px, ${y}px) translate(-50%,-50%)`; el.style.opacity = .7 + (z + 1) * .15; el.style.zIndex = z > 0 ? 3 : 1; }
      });
      ctx.globalAlpha = 1;
    };
    const loop = () => { px += (tx - px) * .05; py += (ty - py) * .05; angle += .0022 + spin; spin *= .93; tick++; draw(); if (visible && !reduced()) raf = requestAnimationFrame(loop); };
    const start = () => { cancelAnimationFrame(raf); loop(); };
    const move = e => {
      tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5;
      if (drag !== null) { spin = (e.clientX - drag) * .004; drag = e.clientX; }
    };
    const down = e => { drag = e.clientX; }, up = () => { drag = null; };
    c.addEventListener('pointerdown', down); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    const ro = new ResizeObserver(() => { resize(); start(); }); ro.observe(box);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else cancelAnimationFrame(raf); }); io.observe(box);
    const mo = new MutationObserver(() => { colors(); draw(); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    addEventListener('pointermove', move, { passive: true });
    colors(); resize(); start();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); c.removeEventListener('pointerdown', down); };
  }, []);
  return (
    <div className="orbit" ref={wrap}>
      <canvas ref={canvas} aria-hidden />
      {hubs.map(([l, to], i) => <a key={l} ref={el => { tags.current[i] = el; }} href={'#' + to}>{l}</a>)}
    </div>
  );
}

const STEPS = [
  ['Where are you now?', ['Student', 'Working professional', 'Founder or aspiring founder']],
  ['What do you want to grow?', ['Speaking confidence', 'Career readiness', 'Leadership', 'A venture']],
  ['What draws you in?', ['Performing and storytelling', 'Field work and research', 'Ideas and strategy', 'Service and belonging', 'Global exposure']],
];
const SCORES = {
  Student: ['Core Student Community', 'Live Projects'], 'Working professional': ['InteractUp Professionals', 'Fluency and Weekend Sessions'],
  'Founder or aspiring founder': ['Start-Up Group', 'Blueprint Syndicate'], 'Speaking confidence': ['Fluency and Weekend Sessions', 'Theatre Group'],
  'Career readiness': ['LinkedIn Personal Branding', 'Live Projects'], Leadership: ['InspireTalk', 'Mind Nutrients'], 'A venture': ['Blueprint Syndicate', 'Start-Up Group'],
  'Performing and storytelling': ['Theatre Group'], 'Field work and research': ['Live Projects'], 'Ideas and strategy': ['Mind Nutrients', 'Blueprint Syndicate'],
  'Service and belonging': ['InteractUp Social', 'Connect Circle'], 'Global exposure': ['InteractUp International'],
};

export function Finder() {
  const [answers, setAnswers] = useState([]);
  const step = answers.length;
  let result = [];
  if (step === STEPS.length) {
    const tally = {};
    answers.forEach((a, i) => SCORES[a].forEach(n => { tally[n] = (tally[n] || 0) + 1 + i * .25; }));
    result = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n]) => INITIATIVES.find(x => x[0] === n));
  }
  return (
    <div className="panel">
      <div className="steps" aria-label={`Step ${Math.min(step + 1, 3)} of 3`}>{STEPS.map((_, i) => <i key={i} className={i < step ? 'done' : ''} />)}</div>
      <div key={step} className="fade">
        {step < 3 ? <>
          <h3>{STEPS[step][0]}</h3>
          <div className="choices">{STEPS[step][1].map(o => <button type="button" key={o} onClick={() => setAnswers([...answers, o])}>{o}</button>)}</div>
        </> : <>
          <h3>Start with these</h3>
          <ol className="results">{result.map(r => <li key={r[0]}><b>{r[0]}</b><p>{r[2]}</p><a href={'#/initiatives?q=' + encodeURIComponent(r[0])}>View details</a></li>)}</ol>
          <Btn href={LINKS.community}>Join the community</Btn>
        </>}
      </div>
      {step > 0 && <div className="row"><button type="button" className="text-btn" onClick={() => setAnswers(answers.slice(0, -1))}>Back</button><button type="button" className="text-btn" onClick={() => setAnswers([])}>Start over</button></div>}
    </div>
  );
}

export function Booth() {
  const [phase, setPhase] = useState('idle'); // idle | ready | asking | live | done
  const [topic, setTopic] = useState('');
  const [left, setLeft] = useState(30);
  const [note, setNote] = useState('');
  const [url, setUrl] = useState('');
  const [checks, setChecks] = useState({});
  const ref = useRef({}), wave = useRef(null), alive = useRef(true);
  const pick = () => { setTopic(t => { const rest = TOPICS.filter(x => x !== t); return rest[Math.floor(Math.random() * rest.length)]; }); setPhase('ready'); setUrl(''); setNote(''); setChecks({}); setLeft(30); };
  const stop = () => {
    const r = ref.current;
    clearInterval(r.timer); cancelAnimationFrame(r.raf);
    if (r.rec?.state === 'recording') r.rec.stop();
    r.stream?.getTracks().forEach(t => t.stop());
    r.audio?.close(); r.audio = null; r.stream = null;
    if (alive.current) setPhase('done');
  };
  useEffect(() => { alive.current = true; return () => { alive.current = false; stop(); }; }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  const run = () => {
    const end = Date.now() + 30000;
    setPhase('live');
    ref.current.timer = setInterval(() => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); setLeft(s); if (!s) stop(); }, 200);
  };
  const record = async () => {
    setPhase('asking');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) { stream.getTracks().forEach(t => t.stop()); return; }
      const r = ref.current, chunks = [];
      r.stream = stream; r.rec = new MediaRecorder(stream);
      r.rec.ondataavailable = e => chunks.push(e.data);
      r.rec.onstop = () => alive.current && setUrl(URL.createObjectURL(new Blob(chunks, { type: r.rec.mimeType })));
      r.rec.start();
      r.audio = new AudioContext();
      const an = r.audio.createAnalyser(); an.fftSize = 512;
      r.audio.createMediaStreamSource(stream).connect(an);
      const data = new Uint8Array(an.fftSize);
      const paint = () => {
        const c = wave.current;
        if (c) {
          const g = c.getContext('2d'); an.getByteTimeDomainData(data);
          g.clearRect(0, 0, c.width, c.height); g.strokeStyle = getComputedStyle(c).color; g.lineWidth = 2; g.beginPath();
          data.forEach((v, i) => { const x = i / data.length * c.width, y = v / 255 * c.height; i ? g.lineTo(x, y) : g.moveTo(x, y); });
          g.stroke();
        }
        r.raf = requestAnimationFrame(paint);
      };
      run(); paint();
    } catch {
      if (!alive.current) return;
      setNote('The microphone is unavailable or permission was declined. You can still practise with the timer.');
      setPhase('ready');
    }
  };
  const tips = ['Opened with a clear position', 'Gave one concrete example', 'Paused instead of using filler words', 'Ended on a definite last line'];
  const score = Object.values(checks).filter(Boolean).length;
  return (
    <div className="panel booth">
      {phase === 'idle' ? <><h3>Thirty seconds. One topic.</h3><p>Your recording stays in this browser tab. Nothing is uploaded or analysed by AI.</p><Btn onClick={pick}>Start challenge</Btn></> : <>
        <p className="topic">{topic}</p>
        <div className="timer" role="timer" style={{ '--t': left / 30 }}><b>{left}</b><span>seconds</span></div>
        {phase === 'live' && <><canvas ref={wave} width="600" height="90" className="wave" aria-label="Live audio waveform" /><button type="button" className="btn solid" onClick={stop}><span>Finish</span><LuSquare aria-hidden /></button></>}
        {phase === 'asking' && <p role="status">Waiting for microphone permission.</p>}
        {phase === 'ready' && <div className="row center">
          <button type="button" className="btn solid" onClick={record}><span>Record and start</span><LuMic aria-hidden /></button>
          <button type="button" className="btn ghost" onClick={run}>Timer only</button>
          <button type="button" className="text-btn" onClick={pick}>Another topic</button>
        </div>}
        {phase === 'done' && <div className="fade">
          <h3>Time. Now listen back.</h3>
          {url && <audio controls src={url} />}
          <fieldset><legend>Self-review</legend>{tips.map(t => <label key={t}><input type="checkbox" checked={!!checks[t]} onChange={e => setChecks({ ...checks, [t]: e.target.checked })} />{t}</label>)}</fieldset>
          <p role="status">{score} of 4. {score === 4 ? 'Try a harder angle next round.' : 'Pick one unticked item and work on it next round.'}</p>
          <div className="row center"><button type="button" className="btn solid" onClick={pick}><span>New round</span><LuRotateCcw aria-hidden /></button><Btn href={LINKS.booth} kind="ghost">Official booth</Btn></div>
        </div>}
        {note && <p role="alert">{note}</p>}
      </>}
    </div>
  );
}

const SHOTS = [['talk', 'Meetups'], ['board', 'Workshops'], ['huddle', 'Community'], ['present', 'Debates'], ['mingle', 'Meetups'], ['hall', 'Workshops'], ['friends', 'Community'], ['office', 'Debates']];

export function Gallery() {
  const [cat, setCat] = useState('All');
  const [at, setAt] = useState(null);
  const list = SHOTS.filter(s => cat === 'All' || s[1] === cat);
  const go = d => transition('swap', () => setAt(i => (i + d + list.length) % list.length));
  return (
    <>
      <Filters label="Gallery category" options={['All', 'Meetups', 'Workshops', 'Debates', 'Community']} value={cat} onChange={c => transition('swap', () => setCat(c))} />
      <p className="note">Illustrative stock photography, grouped by activity type. Replace with InteractUp event photos.</p>
      <div className="gallery" key={cat}>
        {list.map(([n], i) => <button type="button" key={n} onClick={() => setAt(i)} aria-label={'Enlarge: ' + PHOTOS[n][1]}><Img name={n} sizes="(max-width: 760px) 50vw, 25vw" /><span>{list[i][1]}</span></button>)}
      </div>
      {at !== null && (
        <Modal title="Image viewer" onClose={() => setAt(null)}>
          <div onKeyDown={e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
            <Img key={list[at][0]} name={list[at][0]} className="large fade" sizes="90vw" eager />
            <div className="row between">
              <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous image"><LuChevronLeft /></button>
              <p>{PHOTOS[list[at][0]][1]} (stock)</p>
              <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next image"><LuChevronRight /></button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
