import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

export default function Navbar() {
  const { profile } = useApp();
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  const initials = profile.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();

  return (
    <header className="navbar">
      <Link to="/" className="brand navbar-brand">
        Campus<span>Flow</span>
      </Link>
      <p className="navbar-date">{today}</p>
      <Link to="/profile" className="profile-chip">
        <span className="avatar" aria-hidden="true">{initials}</span>
        <span className="profile-name">{profile.name}</span>
        <span className="sr-only">, open profile</span>
      </Link>
    </header>
  );
}
