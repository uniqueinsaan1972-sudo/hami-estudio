import { Link } from "../lib/router";

export default function NotFound() {
  return (
    <main className="page-top section">
      <div className="wrap empty empty--light">
        <p className="eyebrow">404</p>
        <h1 className="h1">This page could not be found.</h1>
        <Link href="/" className="btn btn--dark">BACK TO HOME</Link>
      </div>
    </main>
  );
}
