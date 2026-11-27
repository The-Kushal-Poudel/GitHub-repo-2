import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import '@fontsource-variable/bricolage-grotesque/wdth.css';
import '@fontsource-variable/newsreader/wght.css';
import '../styles/home.css';
import '../styles/project.css';
import '../styles/blog.css';
import SEO from '../components/common/SEO';
import useCardStack from '../lib/useCardStack';
import { SiteFooter, SiteHeader } from '../components/v2/Chrome';

const minutes = (paras) => Math.max(1, Math.round(paras.join(' ').split(/\s+/).length / 200));

export default function BlogDetail({ data }) {
  const { id } = useParams();
  const { profile } = data;
  const blogs = data.blogsSection.items;
  const at = blogs.findIndex((b) => String(b.id) === String(id));
  const blog = blogs[at];
  const next = at >= 0 && blogs.length > 1 ? blogs[(at + 1) % blogs.length] : null;
  useCardStack(id);
  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!blog) {
    return (
      <div className="v2" id="top">
        <SiteHeader profile={profile} />
        <div className="v2-cards"><section className="v2p-a"><h1 className="v2p-title">Note not found.</h1><Link viewTransition className="v2-btn" to="/#blogs" style={{ marginTop: '2rem' }}>Back to all notes</Link></section></div>
        <SiteFooter profile={profile} />
      </div>
    );
  }

  const paras = blog.content || [];
  return (
    <div className="v2" id="top">
      <SEO title={blog.title} description={blog.description} url={`/blog/${blog.id}`} type="article" />
      <div className="v2n-progress" aria-hidden="true" />
      <SiteHeader profile={profile} />
      <div className="v2-cards">
        <section className="v2p-a v2n-hero" aria-labelledby="v2n-h1">
          <Link viewTransition className="v2p-back" to="/#blogs"><ArrowLeft size={18} aria-hidden="true" /> All notes</Link>
          <h1 id="v2n-h1" className="v2n-title">{blog.title}</h1>
          <p className="v2-lead">{blog.description}</p>
        </section>

        <section className="v2p-b v2n-body" aria-label="Note">
          <dl className="v2n-meta">
            <div><dt>Published</dt><dd>{blog.date}</dd></div>
            {blog.category && <div><dt>Topic</dt><dd>{blog.category}</dd></div>}
            <div><dt>Reading time</dt><dd>{minutes(paras)} min</dd></div>
          </dl>
          <article className="v2n-text">
            {paras.map((p, n) => (/^#{2,3}\s+/.test(p) ? <h2 key={n}>{p.replace(/^#{2,3}\s+/, '')}</h2> : <p key={n}>{p}</p>))}
            {blog.link && <a className="v2-go" href={blog.link} target="_blank" rel="noreferrer">Read the original <ArrowUpRight size={18} aria-hidden="true" /></a>}
          </article>
        </section>

        {next && (
          <section className="v2p-next" aria-label="Next note">
            <Link viewTransition to={`/blog/${next.id}`}>
              <span className="v2p-nl">Next note</span>
              <span className="v2p-nt v2n-nt">{next.title}</span>
              <span className="v2p-nd">{next.description}</span>
              <ArrowUpRight className="v2p-na" size={44} aria-hidden="true" />
            </Link>
          </section>
        )}
      </div>
      <SiteFooter profile={profile} />
    </div>
  );
}
