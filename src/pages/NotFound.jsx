import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="page-header">
      <title>Page not found · Thalia</title>
      <div className="container">
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for doesn’t exist.</p>
        <Link className="button" to="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
