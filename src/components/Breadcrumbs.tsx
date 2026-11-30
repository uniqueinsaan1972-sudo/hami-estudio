import { Link } from "../lib/router";

export interface Crumb { name: string; href?: string }

/** Visible breadcrumb trail (the matching BreadcrumbList JSON-LD comes from src/data/seo.ts). */
export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  return (
    <nav className={`crumbs${light ? " crumbs--light" : ""}`} aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.name}>
              {c.href && !last ? <Link href={c.href}>{c.name}</Link> : <span aria-current={last ? "page" : undefined}>{c.name}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
