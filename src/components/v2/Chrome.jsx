import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const NAV = [
  { label: 'Work', hash: '#projects' },
  { label: 'Stack', hash: '#skills' },
  { label: 'About', hash: '#about' },
  { label: 'Notes', hash: '#blogs' },
  { label: 'Contact', hash: '#contact' },
];

export function SiteHeader({ profile }) {
  return (
    <header className="v2-head">
      <Link viewTransition className="v2-logo" to="/">{profile.name}</Link>
      <nav aria-label="Main">{NAV.map((n) => <Link viewTransition key={n.hash} to={`/${n.hash}`}>{n.label}</Link>)}</nav>
    </header>
  );
}

export function SiteFooter({ profile }) {
  return (
    <footer className="v2-foot">
      <span>© {new Date().getFullYear()} {profile.name}, {profile.location}</span>
      <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
    </footer>
  );
}
