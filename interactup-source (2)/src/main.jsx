import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LuArrowDown, LuPlus, LuSearch } from 'react-icons/lu';
import { LINKS, STATS, PATHWAYS, DOES, PROJECTS, INITIATIVES, OPPORTUNITIES } from './data';
import { useRoute, Nav, Footer, Btn, Reveal, Words, Head, Img, Stat, Filters, Modal, Inquiry } from './ui';
import { useMotion } from './motion';
import { Journey, ImpactStory, Marquee, Showcase, Statement } from './story';
import { Orbit, Finder, Booth, Gallery } from './features';

const PageHead = ({ title, lead, photo, children }) => (
  <section className="page-head wrap" data-scroll="view">
    <div><h1><Words text={title} /></h1><p>{lead}</p><div className="row">{children}</div></div>
    {photo && <Img name={photo} eager className="mask" />}
  </section>
);

const Stats = () => <section className="stats wrap" aria-label="Figures published by InteractUp">{STATS.map(([n, s, l]) => <Stat key={l} n={n} suffix={s} label={l} />)}</section>;

function Accordion({ items }) {
  return <div className="acc">{items.map(([t, d], i) => <details key={t} name="acc" open={!i}><summary>{t}<LuPlus aria-hidden /></summary><p>{d}</p></details>)}</div>;
}

function Projects() {
  const [i, setI] = useState(0);
  const [title, text, skills, photo] = PROJECTS[i];
  return (
    <div className="projects">
      <div role="group" aria-label="Project type">{PROJECTS.map((p, k) => <button type="button" key={p[0]} aria-pressed={k === i} onClick={() => setI(k)}>{p[0]}</button>)}</div>
      <div className="fade" key={i}><Img name={photo} className="mask-now" /><h3>{title}</h3><p>{text}</p><small>Skills practised: {skills}</small></div>
    </div>
  );
}

function OppList({ items }) {
  return (
    <ul className="opps">{items.map(([t, cat, d, el, st, to, apply]) => (
      <Reveal as="li" key={t}>
        <div><small>{cat}</small><h3>{t}</h3></div>
        <div><p>{d}</p><small>Eligibility: {el}. Status: {st}.</small></div>
        <div className="row"><a className="text-btn" href={'#' + to}>{to === '/contact' ? 'Ask about it' : 'Details'}</a>{apply && <Btn href={apply} kind="ghost">{apply.includes('forms.gle') ? 'Apply' : apply.includes('whatsapp') ? 'Ask on WhatsApp' : 'Official page'}</Btn>}</div>
      </Reveal>
    ))}</ul>
  );
}

const FinalCta = () => (
  <section className="final" data-scroll="view">
    <Img name="mingle" className="final-bg" sizes="100vw" />
    <Reveal className="wrap"><h2><Words text="Your next chapter starts here." /></h2><Btn href={LINKS.community} kind="invert">Become part of InteractUp</Btn></Reveal>
  </section>
);

function Home() {
  return (
    <>
      <section className="hero" data-scroll="view">
        <div className="glow" aria-hidden />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>
              <span className="line"><Words text="You don’t have to" /></span>
              <span className="line"><Words start={4} text="be great to start." /></span>
              <em><span className="line"><Words start={8} text="You have to start" /></span><span className="line"><Words start={12} text="to be great." /></span></em>
            </h1>
            <div className="hero-sub rise">
              <p>A community where ambition meets opportunity. Build confidence, develop real-world skills, connect with exceptional people and turn your ideas into meaningful impact.</p>
              <div className="row"><button type="button" className="btn solid" onClick={() => document.getElementById('ecosystem').scrollIntoView({ behavior: 'smooth' })}><span>Explore InteractUp</span><LuArrowDown aria-hidden /></button><Btn href={LINKS.community} kind="ghost">Join the community</Btn></div>
            </div>
          </div>
          <div className="stage">
            <Img name="talk" eager className="arch mask" sizes="(max-width: 760px) 90vw, 36vw" />
            <Img name="board" eager className="inset-shot mask" sizes="220px" />
            <Orbit />
          </div>
        </div>
        <span className="scroll-cue" aria-hidden>Scroll<i /></span>
      </section>
      <Marquee />
      <Statement />
      <Journey />
      <ImpactStory />
      <Showcase />
      <section className="section tint"><div className="wrap">
        <Head title="Featured opportunities"><Btn to="/opportunities" kind="ghost">View all</Btn></Head>
        <OppList items={[OPPORTUNITIES[0], OPPORTUNITIES[3], OPPORTUNITIES[4]]} />
      </div></section>
      <section className="section wrap split">
        <Reveal><h2>What we do</h2><p>Eight ways members grow, from a first impromptu speech to a first client brief.</p><div className="stack"><Img name="board" className="parallax" /><Img name="talk" /></div></Reveal>
        <Accordion items={DOES} />
      </section>
      <section className="section tint"><div className="wrap">
        <Head title="Live projects" lead="Execution work that happens outside the meeting room." />
        <Projects />
      </div></section>
      <section className="section wrap community-x" data-scroll="view">
        <Head title="Community experience" lead="Discussions, debates, meetups and learning sessions."><Btn to="/community" kind="ghost">Visit the community</Btn></Head>
        <div className="mosaic"><Img name="mingle" className="parallax" /><Img name="present" /><Img name="huddle" /></div>
      </section>
      <section className="section wrap split">
        <Img name="hall" className="parallax tall" />
        <Reveal><h2>Bring a chapter to your campus</h2><p>An official InteractUp chapter gives students campus competitions, research and development work, live projects, internships and access to international delegations.</p><Btn to="/colleges">Explore college partnership</Btn></Reveal>
      </section>
      <FinalCta />
    </>
  );
}

const VALUES = [['Start first', 'Action comes before polish.'], ['Practise in the open', 'Skill grows with stage time and honest feedback.'], ['Lift each other', 'Peers teach peers.'], ['Do real work', 'Projects and service count more than claims.']];

function ImpactExplorer() {
  const views = { Community: [[6000, '+', 'Members'], 'A free global community of students, working professionals and founders.'], Campuses: [[45, '+', 'Campuses'], 'Campus chapters and reach across India.'], Programmes: [[13, '', 'Initiatives'], 'From speaking practice to ventures, service and global conferences.'], Outcomes: [[300, '+', 'Students helped with stage anxiety'], 'As published by InteractUp in May 2026, alongside 400+ business case outlines solved.'] };
  const [v, setV] = useState('Community');
  const [[n, s, l], text] = views[v];
  return (
    <div className="explorer">
      <Filters label="Impact view" options={Object.keys(views)} value={v} onChange={setV} />
      <div className="fade" key={v}><Stat n={n} suffix={s} label={l} /><p>{text}</p></div>
    </div>
  );
}

const Timeline = ({ items }) => <ol className="timeline">{items.map(([t, d], i) => <Reveal as="li" key={t} delay={i * 80}><h3>{t}</h3><p>{d}</p></Reveal>)}</ol>;

const About = () => (
  <>
    <PageHead title="A place to find your voice" photo="friends" lead="InteractUp is a free global public speaking and leadership community for students, working professionals and founders." />
    <section className="section wrap twin">
      <Reveal><h2>Vision</h2><p className="big">A generation that does not wait to feel ready before it speaks, leads or builds.</p></Reveal>
      <Reveal delay={120}><h2>Mission</h2><p className="big">Give people regular practice, real projects and a peer network that turns intent into ability.</p></Reveal>
      <p className="note">Proposed wording for InteractUp to approve. The official site does not publish a separate vision, mission or values statement.</p>
    </section>
    <section className="section tint"><div className="wrap">
      <Head title="Core values" lead="Proposed, drawn from how the community describes its work." />
      <div className="values">{VALUES.map(([t, d]) => <Reveal key={t}><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
    </div></section>
    <section className="section wrap">
      <Head title="A member’s journey" lead="The philosophy in four moves." />
      <Timeline items={[['Speak', 'Take the floor in a small batch or a thirty-second challenge.'], ['Connect', 'Join circles, talks and peer sessions.'], ['Execute', 'Take on live projects and competitions.'], ['Lead', 'Coach others and help run the community.']]} />
    </section>
    <section className="section wrap"><Head title="Impact and presence" lead="Campuses across India, with monthly international youth conferences." /><ImpactExplorer /></section>
    <section className="section wrap split">
      <div className="stack"><Img name="mingle" /><Img name="collab" className="parallax" /></div>
      <Reveal><h2>Leadership and governance</h2><p>InteractUp was founded by Aditya Govil. A National Core Committee leads the community; its tenure rosters are currently being curated.</p><Btn to="/community">Meet the community</Btn></Reveal>
    </section>
    <FinalCta />
  </>
);

function Initiatives({ query }) {
  const [q, setQ] = useState(query);
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const list = INITIATIVES.filter(x => (cat === 'All' || x[1] === cat) && x.join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <PageHead title="Thirteen ways in" lead="Search by interest, or filter by the kind of growth you want."><Btn to="/find" kind="ghost">Help me choose</Btn></PageHead>
      <section className="section wrap">
        <label className="search"><LuSearch aria-hidden /><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search initiatives" aria-label="Search initiatives" /></label>
        <Filters label="Category" options={['All', ...new Set(INITIATIVES.map(x => x[1]))]} value={cat} onChange={setCat} />
        <p className="note" role="status">{list.length} initiative{list.length === 1 ? '' : 's'}</p>
        {!list.length && <p>Nothing matches. <button type="button" className="text-btn" onClick={() => { setQ(''); setCat('All'); }}>Clear search</button></p>}
        <div className="dir">{list.map(x => <button type="button" key={x[0]} onClick={() => setOpen(x)} className="fade"><small>{x[1]}</small><h3>{x[0]}</h3><p>{x[2]}</p><LuPlus aria-hidden /></button>)}</div>
      </section>
      {open && (
        <Modal title={open[0]} onClose={() => setOpen(null)}>
          <h2>{open[0]}</h2><p>{open[2]}</p>
          <dl><dt>Audience</dt><dd>{open[3]}</dd><dt>Benefits</dt><dd>{open[4]}</dd><dt>Activities</dt><dd>{open[5]}</dd></dl>
          <Btn href={open[6] || LINKS.community}>{open[6] ? 'Apply' : 'Ask to join'}</Btn>
        </Modal>
      )}
    </>
  );
}

function Opportunities() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const list = OPPORTUNITIES.filter(x => (cat === 'All' || x[1] === cat) && (x[0] + x[2] + x[1]).toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <PageHead title="Find your next stage" lead="Competitions, workshops, projects and programmes. No dates are shown unless InteractUp has published them." photo="present" />
      <section className="section wrap">
        <label className="search"><LuSearch aria-hidden /><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search opportunities" aria-label="Search opportunities" /></label>
        <Filters label="Category" options={['All', ...new Set(OPPORTUNITIES.map(x => x[1]))]} value={cat} onChange={setCat} />
        {list.length ? <OppList key={cat + q} items={list} /> : <p>Nothing matches. <button type="button" className="text-btn" onClick={() => { setQ(''); setCat('All'); }}>Clear search</button></p>}
      </section>
    </>
  );
}

const Partnership = ({ title, lead, photo, benefitsTitle, benefits, steps, formTitle, kind, fields }) => {
  const go = () => document.getElementById('inquiry').scrollIntoView({ behavior: 'smooth' });
  return (
    <>
      <PageHead title={title} lead={lead} photo={photo}><Btn onClick={go}>Make an enquiry</Btn></PageHead>
      <section className="section wrap">
        <Head title={benefitsTitle} />
        <div className="values">{benefits.map(([t, d]) => <Reveal key={t}><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
      </section>
      <section className="section tint"><div className="wrap"><Head title="How it works" lead="A suggested process; confirm terms with the team." /><Timeline items={steps} /></div></section>
      <section className="section wrap split" id="inquiry">
        <Reveal><h2>{formTitle}</h2><p>Your details are not stored. The form prepares a WhatsApp message to InteractUp’s partnership line.</p></Reveal>
        <Inquiry key={kind} kind={kind} fields={fields} />
      </section>
    </>
  );
};

const Colleges = () => <Partnership kind="college partnership" title="A campus chapter, built with you" photo="hall"
  lead="For college management, universities, placement cells, faculty coordinators and student development teams." benefitsTitle="What a chapter offers"
  benefits={[['Leadership and skills', 'Speaking, interview and leadership practice.'], ['Campus competitions', 'Debate and speaking events on your campus.'], ['Research and development', 'Collaborative research work for students.'], ['Live projects', 'Field briefs that build working habits.'], ['Internship pathways', 'Routes from chapter work into internships.'], ['International delegations', 'Access to international delegation opportunities.'], ['University Immersion', 'Two to seven days in New Delhi, from ₹3,000 per student per day. Final quotes vary.']]}
  steps={[['Enquire', 'Share your institution and goals.'], ['Scope', 'Agree activities and a faculty coordinator.'], ['Launch', 'Recruit a student team and open the chapter.'], ['Review', 'Look at participation and plan the next term.']]}
  formTitle="Institutional enquiry" fields={['Your name', 'Institution', 'Role', 'Official email']} />;

const Partners = () => <Partnership kind="corporate partnership" title="Work with India’s next cohort" photo="office"
  lead="Brief a youth community on research, field work, activation and competitions." benefitsTitle="Ways to collaborate"
  benefits={[['Youth engagement', 'Sessions and challenges with students and early professionals.'], ['Campus activation', 'On-campus engagement planned around your brief.'], ['Market research', 'Pan-India market and youth research.'], ['Field audits', 'Mystery, fixed asset and stock audits.'], ['National competitions', 'Co-design a challenge around a real problem.'], ['Talent discovery', 'See how participants think and present.'], ['Brand visibility', 'Appear alongside events and initiatives.']]}
  steps={[['Brief', 'Tell us the question or outcome.'], ['Design', 'Agree scope, locations and reporting.'], ['Execute', 'Teams carry out the work.'], ['Report', 'Review findings and next steps.']]}
  formTitle="Partnership enquiry" fields={['Your name', 'Company', 'Work email', 'Phone']} />;

const PEOPLE = [['Aditya Govil', 'Founder', 'AG'], ['Mrs. Shweta Shukla', 'Fluency and operations coaching, Monday and Wednesday batches', 'SS'], ['Name to be confirmed', 'National Core Committee', ''], ['Name to be confirmed', 'National Core Committee', '']];

const Community = () => (
  <>
    <PageHead title="People make the room" photo="huddle" lead="Workshops, debates, peer circles and networking meetups."><Btn href={LINKS.community}>Join on WhatsApp</Btn></PageHead>
    <section className="section wrap">
      <Head title="Leadership" lead="Only names published by InteractUp are shown. Committee rosters are being curated." />
      <div className="people">{PEOPLE.map(([n, r, m], i) => <Reveal key={i} delay={i * 80} className={m ? '' : 'empty'}><div aria-hidden>{m || '?'}</div><h3>{n}</h3><p>{r}</p></Reveal>)}</div>
    </section>
    <section className="section tint"><div className="wrap"><Head title="Community activities" /><Accordion items={[['Workshops', 'Fluency batches and personal branding sessions.'], ['Debates', 'Impromptu debate, extempore, JAM and turncoat formats.'], ['Networking meetups', 'InspireTalk, peer circles and Mind Nutrients.']]} /></div></section>
    <section className="section wrap"><Head title="Live experience gallery" /><Gallery /></section>
    <FinalCta />
  </>
);

const Contact = () => (
  <>
    <PageHead title="Say hello" lead="For membership, join the WhatsApp community. For partnerships, message the partnership line.">
      <Btn href={LINKS.community}>WhatsApp community</Btn><Btn href={'https://wa.me/' + LINKS.whatsapp} kind="ghost">+91 83838 48516</Btn><Btn href={LINKS.linkedin} kind="ghost">LinkedIn</Btn><Btn href={LINKS.instagram} kind="ghost">Instagram</Btn>
    </PageHead>
    <section className="section wrap split"><Reveal><h2>Send a message</h2><p>Ask about initiatives, NEXUS or anything else.</p></Reveal><Inquiry kind="general" fields={['Your name', 'Email']} /></section>
  </>
);

const ROUTES = {
  '/': [Home, 'Youth leadership and public speaking community', 'Build confidence, real-world skills and connections with InteractUp.'],
  '/about': [About, 'About', 'Who InteractUp is, how it works and who leads it.'],
  '/initiatives': [Initiatives, 'Initiatives', 'Search InteractUp’s thirteen initiatives.'],
  '/opportunities': [Opportunities, 'Opportunities', 'Competitions, workshops, projects and programmes.'],
  '/colleges': [Colleges, 'For Colleges', 'Launch an InteractUp campus chapter.'],
  '/partners': [Partners, 'For Partners', 'Corporate and brand collaboration with InteractUp.'],
  '/community': [Community, 'Community', 'Leadership, activities and gallery.'],
  '/find': [() => <><PageHead title="Find your circle" lead="Three questions, three suggested places to start." /><section className="section wrap"><Finder /></section></>, 'Find Your Circle', 'A guided way to choose an initiative.'],
  '/booth': [() => <><PageHead title="The speaker booth" lead="A thirty-second impromptu speaking drill." /><section className="section wrap"><Booth /></section></>, 'Speaker Booth', 'Practise speaking for thirty seconds.'],
  '/contact': [Contact, 'Contact', 'Reach InteractUp.'],
};

const intro = (() => { try { if (sessionStorage.getItem('iu-seen')) return false; sessionStorage.setItem('iu-seen', 1); } catch {} return true; })();
document.documentElement.classList.toggle('intro', intro);

function App() {
  const full = useRoute();
  const [path, search] = full.split('?');
  const [Page, title, desc] = ROUTES[path] || [() => <PageHead title="Page not found" lead="That address does not exist."><Btn to="/">Go home</Btn></PageHead>, 'Not found', ''];
  useEffect(() => {
    document.title = `${title} | InteractUp`;
    document.querySelector('meta[name=description]').content = desc;
  }, [title, desc]);
  useMotion(full);
  return (
    <>
      {intro && <div className="curtain" aria-hidden><span>Interact<em>Up</em><i /></span></div>}
      <div className="halo" aria-hidden />
      <button type="button" className="skip" onClick={() => { const m = document.getElementById('main'); m.focus(); m.scrollIntoView(); }}>Skip to content</button>
      <Nav path={path} />
      <main id="main" tabIndex="-1" key={full}><Page query={new URLSearchParams(search).get('q') || ''} /></main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
