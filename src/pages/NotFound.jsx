import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="panel mx-auto max-w-xl p-8 text-center">
      <p className="label-mono mb-3 text-[var(--accent)]">404</p>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-3 text-[0.9rem] leading-7 text-[var(--text-muted)]">That page does not exist. Use the navigation to find a lesson, project, or resource.</p>
      <Link to="/" className="btn-primary mt-6 justify-center">Back to Dashboard</Link>
    </div>
  );
}
