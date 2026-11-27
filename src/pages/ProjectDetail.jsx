import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import '@fontsource-variable/bricolage-grotesque/wdth.css';
import '@fontsource-variable/newsreader/wght.css';
import '../styles/home.css';
import '../styles/project.css';
import SEO from '../components/common/SEO';
import { GitHubIcon } from '../lib/icons';
import useCardStack from '../lib/useCardStack';
import { SiteFooter, SiteHeader } from '../components/v2/Chrome';

const joinList = (a = []) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0] || '');

function Lightbox({ gallery, index, setIndex, title }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + gallery.length) % gallery.length);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; opener?.focus?.(); };
  }, [gallery.length, setIndex]);
  const shot = gallery[index];
  return (
    <div className="v2p-lb" role="dialog" aria-modal="true" aria-label={`${title} screenshot viewer`} onMouseDown={(e) => { if (e.target === e.currentTarget) setIndex(null); }}>
      <button ref={closeRef} type="button" className="v2p-lbx" onClick={() => setIndex(null)} aria-label="Close screenshot viewer"><X size={20} /></button>
      {gallery.length > 1 && <>
        <button type="button" className="v2p-lbn prev" onClick={() => setIndex((index - 1 + gallery.length) % gallery.length)} aria-label="Previous screenshot"><ChevronLeft size={22} /></button>
        <button type="button" className="v2p-lbn next" onClick={() => setIndex((index + 1) % gallery.length)} aria-label="Next screenshot"><ChevronRight size={22} /></button>
      </>}
      <img src={shot.url} alt={shot.alt || `${title} screenshot ${index + 2}`} />
    </div>
  );
}

export default function ProjectDetail({ data }) {
  const { slug } = useParams();
  const { profile } = data;
  const projects = data.projectsSection?.items || [];
  const i = projects.findIndex((p) => p.slug === slug);
  const project = projects[i];
  const next = i >= 0 && projects.length > 1 ? projects[(i + 1) % projects.length] : null;
  const gallery = (project?.images || []).filter((x, n) => x?.url && (n > 0 || x.url !== project?.image));
  const [lb, setLb] = useState(null);
  useCardStack(slug);
  useEffect(() => { window.scrollTo(0, 0); setLb(null); }, [slug]);

  if (!project) {
    return (
      <div className="v2" id="top">
        <SiteHeader profile={profile} />
        <div className="v2-cards"><section className="v2p-a"><h1 className="v2p-title">Project not found.</h1><Link viewTransition className="v2-btn" to="/#projects" style={{ marginTop: '2rem' }}>Back to all work</Link></section></div>
        <SiteFooter profile={profile} />
      </div>
    );
  }

  const arch = project.architecture?.length ? project.architecture : ['Input', 'Business rules', 'Application flow', 'Output'];
  const decisions = project.decisions || [];
  const features = project.features || [];

  return (
    <div className="v2" id="top">
      <SEO title={`${project.title}, case study`} description={project.description} url={`/project/${project.slug}`} />
      <SiteHeader profile={profile} />
      <div className="v2-cards">
        <section className={`v2p-a v2p-hero${project.image ? '' : ' solo'}`} aria-labelledby="v2p-h1">
          <div>
            <Link viewTransition className="v2p-back" to="/#projects"><ArrowLeft size={18} aria-hidden="true" /> All work</Link>
            <p className="v2p-status">{project.status}</p>
            <h1 id="v2p-h1" className="v2p-title">{project.title}</h1>
            <p className="v2-lead">{project.description}</p>
            <dl className="v2p-meta">
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              {project.techStack?.length > 0 && <div><dt>Built with</dt><dd>{joinList(project.techStack)}</dd></div>}
            </dl>
            <div className="v2-cta">
              {project.liveLink && <a className="v2-btn" href={project.liveLink} target="_blank" rel="noreferrer">Visit live project <ArrowUpRight size={18} aria-hidden="true" /></a>}
              {project.githubLink && <a className="v2-tl" href={project.githubLink} target="_blank" rel="noreferrer"><GitHubIcon size={18} /> View code</a>}
            </div>
          </div>
          {project.image && <figure className="v2p-cover"><img src={project.image} alt={project.imageAlt || `${project.title} preview`} /></figure>}
        </section>

        <section className="v2p-b" aria-labelledby="v2p-problem">
          <div className="v2p-two">
            <h2 id="v2p-problem">The problem</h2>
            <p className="v2-big">{project.problem || project.challenge}</p>
          </div>
          <div className="v2p-two">
            <h2>What I did</h2>
            <p className="v2-big">{project.contribution || project.description}</p>
          </div>
        </section>

        <section className="v2p-a" aria-labelledby="v2p-arch">
          <h2 id="v2p-arch">How it fits together</h2>
          <ol className="v2p-flow">
            {arch.map((step, n) => <li key={step}>{n > 0 && <ArrowRight size={22} aria-hidden="true" />}<span>{step}</span></li>)}
          </ol>
          {decisions.length > 0 && <>
            <h3 className="v2p-sub">Decisions that shaped it</h3>
            <ul className="v2p-dec">{decisions.map((d) => <li key={d}>{d}</li>)}</ul>
          </>}
        </section>

        {features.length > 0 && (
          <section className="v2p-b" aria-labelledby="v2p-feat">
            <h2 id="v2p-feat">What it does</h2>
            <ul className="v2p-feat">{features.map((f) => <li key={f}><Check size={20} aria-hidden="true" />{f}</li>)}</ul>
          </section>
        )}

        {gallery.length > 0 && (
          <section className="v2p-a" aria-labelledby="v2p-shots">
            <h2 id="v2p-shots">Screens</h2>
            <div className="v2p-shots">
              {gallery.map((g, n) => (
                <button type="button" key={g.url} onClick={() => setLb(n)} aria-label={`Open screenshot ${n + 1} of ${gallery.length}`}>
                  <img src={g.url} alt={g.alt || `${project.title} screen ${n + 2}`} loading="lazy" />
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="v2p-b" aria-labelledby="v2p-out">
          <div className="v2p-two"><h2 id="v2p-out">Outcome</h2><p className="v2-big">{project.outcome}</p></div>
          <div className="v2p-two"><h2>Takeaway</h2><p className="v2-big">{project.takeaway || project.challenge}</p></div>
        </section>

        {next && (
          <section className="v2p-next" aria-label="Next project">
            <Link viewTransition to={`/project/${next.slug}`}>
              <span className="v2p-nl">Next project</span>
              <span className="v2p-nt">{next.title}</span>
              <span className="v2p-nd">{next.description}</span>
              <ArrowUpRight className="v2p-na" size={44} aria-hidden="true" />
            </Link>
          </section>
        )}
      </div>
      <SiteFooter profile={profile} />
      {lb !== null && gallery[lb] && <Lightbox gallery={gallery} index={lb} setIndex={setLb} title={project.title} />}
    </div>
  );
}
