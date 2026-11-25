import { Link } from "../lib/router";
import { useSeo } from "../lib/seo";

export default function NotFound() {
  useSeo("Page not found", "This page could not be found.");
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
