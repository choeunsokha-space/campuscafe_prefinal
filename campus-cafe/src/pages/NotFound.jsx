import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="confirmation">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn-secondary">
        Back to Home
      </Link>
    </section>
  );
}