import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Code, Download, Mail } from 'lucide-react';
import '@fontsource-variable/bricolage-grotesque/wdth.css';
import '@fontsource-variable/newsreader/wght.css';
import '../styles/home.css';
import { API_ENABLED, apiUrl } from '../config/api';
import SEO from '../components/common/SEO';
import { GitHubIcon, LinkedInIcon } from '../lib/icons';
import { logoFor } from '../lib/techLogos';

const NAV = [
  { label: 'Work', href: '#projects' },
  { label: 'Stack', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Notes', href: '#blogs' },
  { label: 'Contact', href: '#contact' },
];

/* Break the API-driven headline into up to three balanced lines. */
function splitLines(text, n = 3) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  if (words.length < 4) return [words.join(' ')];
  const per = words.join(' ').length / n;
  const out = [];
  let cur = '';
  words.forEach((w) => {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && next.length > per * 1.15 && out.length < n - 1) { out.push(cur); cur = w; } else cur = next;
  });
  out.push(cur);
  return out;
}

/* Each section is a card; the next card slides over the previous one. */
function useCardStack() {
  useEffect(() => {
    const root = document.querySelector('.v2-cards');
    if (!root) return undefined;
    const cards = [...root.children];
    const header = document.querySelector('.v2-head');
    const mq = window.matchMedia('(min-width: 821px) and (prefers-reduced-motion: no-preference)');
    cards.forEach((c, i) => { c.style.zIndex = i + 1; });
    const layout = () => cards.forEach((c) => {
      c.style.top = mq.matches ? `${Math.min(header.offsetHeight, window.innerHeight - c.offsetHeight)}px` : '';
    });
    const tick = () => cards.forEach((c, i) => {
      const next = cards[i + 1];
      const p = mq.matches && next ? Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / window.innerHeight)) : 0;
      c.style.setProperty('--p', p);
    });
    const onResize = () => { layout(); tick(); };
    const ro = new ResizeObserver(onResize);
    cards.forEach((c) => ro.observe(c));
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', tick, { passive: true });
    onResize();
    return () => { ro.disconnect(); window.removeEventListener('resize', onResize); window.removeEventListener('scroll', tick); };
  }, []);
}

function Hero({ data }) {
  const { profile, hero } = data;
  const lines = splitLines(hero.title);
  const ch = Math.max(...lines.map((l) => l.length), 10);
  return (
    <section className="v2-hero" id="home" aria-labelledby="v2-h1">
      <div className="v2-hl">
        <h1 id="v2-h1" className="v2-h1" style={{ '--ch': ch }}>
          {lines.map((line, i) => <span key={i}>{line} </span>)}
        </h1>
        <p className="v2-lead">{hero.description}</p>
        <div className="v2-cta">
          <a className="v2-btn" href={hero.primaryLink || '#projects'}>{hero.primaryButton || 'See my work'}</a>
          {profile.cv && <a className="v2-tl" href={profile.cv} download={profile.cvFileName}><Download size={18} aria-hidden="true" /> Download CV</a>}
        </div>
      </div>
      <div className="v2-pic">
        <img src={profile.image || '/images/kushal-hero-photo.jpg'} alt={profile.name} />
        {profile.availability && <p>{profile.availability}</p>}
      </div>
    </section>
  );
}

function Work({ data }) {
  const s = data.projectsSection;
  return (
    <section className="v2-work" id="projects" aria-labelledby="v2-work-h">
      <h2 id="v2-work-h">Selected work</h2>
      {s.description && <p className="v2-intro">{s.description}</p>}
      {s.items.map((p) => (
        <article className="v2-proj" key={p.id}>
          <div><h3><Link viewTransition to={`/project/${p.slug}`}>{p.title}</Link></h3><p className="v2-st">{p.status}</p></div>
          <div>
            <p className="v2-ds">{p.description}</p>
            <p className="v2-rl"><strong>{p.role}.</strong>{p.techStack?.length ? ` Built with ${p.techStack.length > 1 ? `${p.techStack.slice(0, -1).join(', ')} and ${p.techStack.at(-1)}` : p.techStack[0]}.` : ''}</p>
            <Link viewTransition className="v2-go" to={`/project/${p.slug}`}>View project <ArrowUpRight size={18} aria-hidden="true" /><span className="v2-sr"> {p.title}</span></Link>
          </div>
          {p.image && <img className="v2-shot" src={p.image} alt={p.imageAlt} loading="lazy" />}
        </article>
      ))}
    </section>
  );
}

function Stack({ data }) {
  return (
    <section className="v2-stack" id="skills" aria-labelledby="v2-stack-h">
      <h2 id="v2-stack-h">Tech stack</h2>
      <div className="v2-groups">
        {data.techStack.groups.map((g) => (
          <div key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((item) => {
                const d = logoFor(item);
                return (
                  <li key={item}>
                    {d ? <svg viewBox="0 0 24 24" role="img" aria-label={`${item} logo`}><path d={d} /></svg> : <Code className="v2-nologo" aria-hidden="true" strokeWidth={1.75} />}
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function About({ data }) {
  const { about, journeySection } = data;
  return (
    <section className="v2-about" id="about" aria-labelledby="v2-about-h">
      <div className="v2-aside">
        <h2 id="v2-about-h">{about.title}</h2>
        <figure className="v2-me"><img src={about.image || '/images/kushal-about.jpg'} alt={`${data.profile.name}, portrait`} loading="lazy" /></figure>
      </div>
      <div>
        <p className="v2-big">{about.description}</p>
        <h3>What I work on</h3>
        <dl className="v2-cap">{about.principles.map((x) => <div key={x.id}><dt>{x.title}</dt><dd>{x.text}</dd></div>)}</dl>
        <h3>Background</h3>
        <ul className="v2-bg">
          {journeySection.items.map((x) => (
            <li key={x.id}><b>{x.title}</b><span className="v2-o">{x.company}</span> <span className="v2-w">{x.period}</span><p>{x.text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Notes({ data }) {
  const items = data.blogsSection.items.slice(0, 3);
  if (!items.length) return null;
  return (
    <section className="v2-notes" id="blogs" aria-labelledby="v2-notes-h">
      <h2 id="v2-notes-h">Notes</h2>
      <div className="v2-notelist">
        {items.map((b) => (
          <article key={b.id}>
            <p className="v2-w">{b.date}{b.category ? `, ${b.category}` : ''}</p>
            <h3><Link viewTransition to={`/blog/${b.id}`}>{b.title}</Link></h3>
            <p>{b.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ data }) {
  const { profile, contact } = data;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (key) => (event) => setForm((v) => ({ ...v, [key]: event.target.value }));
  const mailto = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const submit = async (event) => {
    event.preventDefault();
    setStatus(null);
    if (!API_ENABLED) { mailto(); setStatus({ kind: 'status', message: 'Opening your email app. If nothing opens, email me directly.' }); return; }
    setBusy(true);
    try {
      const response = await fetch(apiUrl('/api/messages'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!response.ok) throw new Error('Submission failed');
      setForm({ name: '', email: '', message: '' });
      setStatus({ kind: 'status', message: 'Message sent. Thanks for reaching out.' });
    } catch {
      setStatus({ kind: 'alert', message: 'Could not reach the server. You can send this with your email app instead.' });
    } finally { setBusy(false); }
  };
  return (
    <section className="v2-contact" id="contact" aria-labelledby="v2-contact-h">
      <div>
        <h2 id="v2-contact-h">{contact.title || 'Got a problem worth solving?'}</h2>
        <p>{contact.description || 'Tell me what you’re building, what’s broken, or what you’d like to make better.'}</p>
        <a className="v2-mail" href={`mailto:${profile.email}`}><Mail size={28} aria-hidden="true" />{profile.email}</a>
        <div className="v2-links">
          <a href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon size={20} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon size={20} /> LinkedIn</a>
          {profile.cv && <a href={profile.cv} download={profile.cvFileName}><Download size={20} aria-hidden="true" /> Download résumé</a>}
        </div>
      </div>
      <form className="v2-form" onSubmit={submit}>
        <label>Your name<input required maxLength={80} autoComplete="name" value={form.name} onChange={set('name')} /></label>
        <label>Your email<input required maxLength={160} type="email" autoComplete="email" value={form.email} onChange={set('email')} /></label>
        <label>About the project<textarea required rows={4} maxLength={3000} value={form.message} onChange={set('message')} /></label>
        <button className="v2-send" type="submit" disabled={busy}>{busy ? 'Sending…' : API_ENABLED ? 'Send message' : 'Open email app'}</button>
        {status && <p className="v2-msg" role={status.kind}>{status.message}{status.kind === 'alert' && <> <button type="button" onClick={mailto}>Open email app</button></>}</p>}
      </form>
    </section>
  );
}

export default function StudioHome({ data }) {
  const { profile } = data;
  useCardStack();
  const schema = {
    '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.role,
    url: 'https://kushalpoudel2060.com.np/', sameAs: [profile.github, profile.linkedin],
  };
  return (
    <div className="v2">
      <SEO schema={schema} />
      <header className="v2-head">
        <a className="v2-logo" href="#home">{profile.name}</a>
        <nav aria-label="Main">{NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
      </header>
      <div className="v2-cards">
        <Hero data={data} />
        <Work data={data} />
        <Stack data={data} />
        <About data={data} />
        <Notes data={data} />
        <Contact data={data} />
      </div>
      <footer className="v2-foot">
        <span>© {new Date().getFullYear()} {profile.name}, {profile.location}</span>
        <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </footer>
    </div>
  );
}
