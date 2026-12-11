import Image from 'next/image';
import photo from '../public/mashood.jpg';
import { profile, facts, projects, others, saas, jobs, skills } from '../data/profile';

const fmt = ([y, m]) => new Date(y, m - 1).toLocaleString('en', { month: 'short', year: 'numeric' });
const ICONS = {
  'Front end': 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  'Back end': 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  Data: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  Integrations: 'M10 3v6H4M14 21v-6h6M4 9l6-6M20 15l-6 6',
  Delivery: 'M4 17l6-6-6-6M12 19h8',
  'AI tools': 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
};
const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const Head = ({ title, sub }) => (
  <div className="head"><h2>{title}</h2><p>{sub}</p></div>
);

export default function Home() {
  const items = [
    ...projects.map((p) => ({ label: p.kind, name: p.name, url: p.url, meta: p.role, points: p.points, stack: p.stack })),
    ...saas.map((s) => ({ label: s.type, name: s.name, url: s.url, meta: s.text, points: s.points })),
  ];
  return (
    <>
      <nav className="nav">
        <div className="wrap">
          <a href="#about" className="logo">MA</a>
          <div className="menu">
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <button id="theme" type="button" aria-label="Toggle light and dark theme">
              <svg className="moon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" /></svg>
              <svg className="sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" /></svg>
            </button>
          </div>
        </div>
      </nav>

      <header className="hero" id="about">
        <div className="wrap hero-grid">
          <div>
            <h1>Hi, I&rsquo;m<br /><span className="grad">{profile.name}</span></h1>
            <p className="role">{profile.role}</p>
            <p className="lede">{profile.summary}</p>
            <p className="cta">
              <a className="btn primary" href="#projects">View My Work</a>
              <a className="btn ghost" href="#contact">Get In Touch</a>
            </p>
          </div>
          <div className="ring">
            <Image src={photo} alt="Mashood Ahamad" priority sizes="(max-width: 800px) 70vw, 400px" />
          </div>
        </div>
        <dl className="wrap facts">
          {facts.map(([n, l]) => (<div key={l}><dt className="grad">{n}</dt><dd>{l}</dd></div>))}
        </dl>
      </header>

      <section id="experience">
        <div className="wrap">
          <Head title="Work Experience" sub="Seventeen years of building scalable solutions" />
          {jobs.map((j) => (
            <article key={j.start.join('-')} className="card job">
              <div className="row"><h3>{j.title}</h3><span className="date">{fmt(j.start)} - {j.end ? fmt(j.end) : 'Present'}</span></div>
              <p className="org">{j.org}</p>
              <ul className="arrows">{j.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="skills">
        <div className="wrap">
          <Head title="Technical Skills" sub="Technologies I work with" />
          <div className="grid3">
            {skills.map(([k, v]) => (
              <div key={k} className="card skill">
                <span className="ico"><Icon d={ICONS[k]} /></span>
                <h3>{k}</h3>
                <p>{v.split(', ').join(' • ')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="wrap">
          <Head title="Featured Projects" sub="Products, CRM, HRM and SaaS platforms I've built" />
          <div className="timeline">
            {items.map((p) => (
              <div key={p.name} className="tl">
                <p className="label">{p.label}</p>
                <article className="card">
                  <h3>{p.url ? <a href={p.url}>{p.name}</a> : p.name}</h3>
                  <p className="meta">{p.meta}</p>
                  <ul className="arrows">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                  {p.stack && <p className="chips">{p.stack.split(', ').map((s) => <span key={s}>{s}</span>)}</p>}
                </article>
              </div>
            ))}
          </div>
          <p className="also">Also built: {others.map(([n, u], i) => (<span key={n}>{i ? ', ' : ''}{u ? <a href={u}>{n}</a> : n}</span>))}.</p>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <Head title="Get In Touch" sub="Open to React.js roles in Delhi NCR." />
          <div className="grid3 contact">
            <a className="card" href={`mailto:${profile.email}`}><b>Email</b><span>{profile.email}</span></a>
            <a className="card" href={profile.linkedin}><b>LinkedIn</b><span>mashood-ahmad-34962842</span></a>
            <div className="card"><b>Location</b><span>{profile.location}</span></div>
          </div>
        </div>
      </section>
      <footer>&copy; 2026 {profile.name}. All rights reserved.</footer>
    </>
  );
}
