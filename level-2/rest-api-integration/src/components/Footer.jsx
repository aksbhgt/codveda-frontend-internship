import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="logo">OpenShelf</p>
        <nav aria-label="Footer">
          <Link to="/">Discover</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/about">About</Link>
        </nav>
        <p>
          Book data and covers from <a href="https://openlibrary.org">Open Library</a>, a project of the Internet
          Archive.
        </p>
      </div>
    </footer>
  );
}
