import React, { useState } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import { PATHWAYS, INITIATIVES, PHOTOS } from './data';
import { Img, Stat, Reveal, Words, Btn } from './ui';

export function Journey() {
  return (
    <section className="journey" id="ecosystem" data-scroll="pin">
      <div className="pin">
        <div className="wrap journey-head">
          <Reveal><h2><Words text="One ecosystem. Multiple possibilities." /></h2></Reveal>
          <div className="rail" aria-hidden><i /></div>
        </div>
        <div className="viewport">
          <div className="track">{PATHWAYS.map(([t, d, to, cta, p], i) => (
            <article key={t} className={`panel-x v${i}`}>
              <Img name={p} sizes="(max-width: 900px) 100vw, 45vw" />
              <div><h3>{t}</h3><p>{d}</p><Btn to={to} kind="ghost">{cta}</Btn></div>
            </article>
          ))}</div>
        </div>
      </div>
    </section>
  );
}

const CHAPTERS = [
  [6000, '+', 'Community members', 'Students, working professionals and founders in one free community.', 'mingle'],
  [45, '+', 'Campuses and campus chapters', 'A presence that travels from campus to campus across India.', 'hall'],
  [13, '', 'Initiatives', 'Speaking, ventures, live projects, service and global conferences.', 'collab'],
  [400, '+', 'Business case outlines solved', 'Thinking practised on problems, not only discussed.', 'board'],
];

export function ImpactStory() {
  return (
    <section className="story" data-scroll="pin" data-steps="4" aria-label="Figures published by InteractUp">
      <div className="pin">
        <div className="wrap story-in">
          {CHAPTERS.map(([n, s, l, d, p]) => (
            <article key={l}>
              <div><Stat n={n} suffix={s} label={l} /><p>{d}</p></div>
              <Img name={p} />
            </article>
          ))}
          <div className="ticks" aria-hidden>{CHAPTERS.map(c => <i key={c[2]} />)}</div>
        </div>
      </div>
    </section>
  );
}

export const Marquee = () => (
  <div className="marquee" aria-hidden>
    <div>{[0, 1].map(k => <span key={k}>{INITIATIVES.slice(2, 10).map(x => <b key={x[0]}>{x[0]}</b>)}</span>)}</div>
  </div>
);

const SHOW = [['Fluency and Weekend Sessions', 'talk'], ['InspireTalk', 'present'], ['Theatre Group', 'huddle'], ['Blueprint Syndicate', 'board'], ['Live Projects', 'table'], ['Connect Circle', 'friends']];

export function Showcase() {
  const [at, setAt] = useState(0);
  return (
    <section className="section wrap showcase">
      <Reveal className="head"><h2><Words text="Find the room where you grow." /></h2><div><p>Six of thirteen initiatives. Each one gives practice a different shape.</p><Btn to="/initiatives" kind="ghost">All initiatives</Btn></div></Reveal>
      <div className="show-grid">
        <ul>{SHOW.map(([n, p], i) => {
          const x = INITIATIVES.find(v => v[0] === n);
          return (
            <Reveal as="li" key={n} delay={i * 50}>
              <a href={'#/initiatives?q=' + encodeURIComponent(n)} className={i === at ? 'on' : ''} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)}>
                <Img name={p} className="thumb" sizes="90px" /><span><h3>{n}</h3><small>{x[1]}</small></span><LuArrowUpRight aria-hidden />
              </a>
            </Reveal>
          );
        })}</ul>
        <div className="preview">{SHOW.map(([n, p], i) => <figure key={n} className={i === at ? 'on' : ''} aria-hidden={i !== at}><Img name={p} /><figcaption>{INITIATIVES.find(v => v[0] === n)[2]} <small>Stock photograph, {PHOTOS[p][1].toLowerCase()}.</small></figcaption></figure>)}</div>
      </div>
    </section>
  );
}

const LINE = 'InteractUp is a free global public speaking and leadership community. You speak before you feel ready, work on real briefs, and grow beside people doing the same.';

export const Statement = () => (
  <section className="statement" data-scroll="view">
    <p className="wrap">{LINE.split(' ').map((w, i, all) => <span key={i} style={{ '--i': i / all.length }}>{w} </span>)}</p>
  </section>
);
