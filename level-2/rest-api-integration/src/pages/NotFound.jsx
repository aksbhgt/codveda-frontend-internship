import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container section prose">
      <p className="label">Error 404</p>
      <h1>This page is off the shelf.</h1>
      <p>The address you followed does not exist.</p>
      <Link to="/" className="button">Back to Discover</Link>
    </div>
  );
}
