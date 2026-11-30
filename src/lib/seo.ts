import { useEffect } from "react";
import { useRoute } from "./router";
import { SITE } from "../data/site";
import { abs, getPageMeta, jsonLdScript, NOT_FOUND_META, type PageMeta } from "../data/seo";

function setMeta(attr: "name" | "property", key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (content === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function apply(m: PageMeta) {
  const url = abs(m.path === "/404" ? window.location.pathname : m.path);
  document.title = m.title;
  setMeta("name", "description", m.description);
  setMeta("name", "robots", m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");

  setMeta("property", "og:site_name", SITE.name);
  setMeta("property", "og:locale", "en_PK");
  setMeta("property", "og:type", m.ogType);
  setMeta("property", "og:title", m.title);
  setMeta("property", "og:description", m.description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", abs(m.ogImage.src));
  setMeta("property", "og:image:width", String(m.ogImage.width));
  setMeta("property", "og:image:height", String(m.ogImage.height));
  setMeta("property", "og:image:alt", m.ogImage.alt);
  setMeta("property", "article:published_time", m.published ?? null);
  setMeta("property", "article:modified_time", m.modified ?? null);

  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", m.title);
  setMeta("name", "twitter:description", m.description);
  setMeta("name", "twitter:image", abs(m.ogImage.src));
  setMeta("name", "twitter:image:alt", m.ogImage.alt);

  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (m.noindex) {
    link?.remove();
  } else {
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }

  let ld = document.head.querySelector<HTMLScriptElement>("script#page-ld");
  const json = jsonLdScript(m.jsonLd);
  if (!json) {
    ld?.remove();
  } else {
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = "page-ld";
      document.head.appendChild(ld);
    }
    ld.textContent = json;
  }
}

/**
 * Keeps <title>, meta, canonical, Open Graph and JSON-LD in step with the current route.
 * Values come from src/data/seo.ts, the same source the build-time prerender uses,
 * so crawlers (static HTML) and visitors (client-side navigation) always see identical metadata.
 */
export function useSeo() {
  const { path } = useRoute();
  useEffect(() => {
    apply(getPageMeta(path) ?? NOT_FOUND_META);
  }, [path]);
}
