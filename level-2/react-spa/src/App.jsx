import { useEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import PageTransition from './components/PageTransition.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Courses from './pages/Courses.jsx';
import Profile from './pages/Profile.jsx';
import { useApp } from './context/AppContext.jsx';

const titles = { '/': 'Dashboard', '/courses': 'Courses', '/profile': 'Profile' };

function NotFound() {
  return (
    <section className="page-heading">
      <h1>Page not found</h1>
      <p>That address does not exist in CampusFlow.</p>
      <Link to="/" className="button">Back to dashboard</Link>
    </section>
  );
}

export default function App() {
  const location = useLocation();
  const { notice } = useApp();
  const mainRef = useRef(null);
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    document.title = `${titles[location.pathname] ?? 'Not found'} · CampusFlow`;
    // Move keyboard and screen reader focus to the new page after navigating.
    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname;
      mainRef.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="shell">
        <Sidebar />
        <div className="content">
          <Navbar />
          <main id="main" ref={mainRef} tabIndex={-1}>
            <AnimatePresence mode="wait" initial={false}>
              <PageTransition key={location.pathname}>
                <Routes location={location}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/courses" element={<Courses />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </PageTransition>
            </AnimatePresence>
          </main>
        </div>
      </div>
      <div className="toast-region" role="status" aria-live="polite">
        {notice && <p className="toast" key={notice.id}>{notice.message}</p>}
      </div>
    </MotionConfig>
  );
}
