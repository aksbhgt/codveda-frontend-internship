import { NavLink } from 'react-router-dom';
import { BookOpen, LayoutDashboard, UserRound } from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/profile', label: 'Profile', icon: UserRound },
];

// Side rail on desktop, bottom tab bar on small screens (see index.css).
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="brand">
        Campus<span>Flow</span>
      </p>
      <nav aria-label="Primary">
        <ul>
          {links.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'}>
                <Icon size={18} aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <p className="sidebar-note">Demo data. Changes are saved only in this browser.</p>
    </aside>
  );
}
