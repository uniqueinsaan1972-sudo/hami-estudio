import { useState } from "react";
import { abs } from "../data/seo";

interface Props {
  /** site path of the page being shared, e.g. "/blog/some-article" */
  path: string;
  title: string;
  /** site path of the social image, used by Pinterest */
  image?: string;
}

type Status = "" | "copied" | "ig";

/** Share buttons: WhatsApp, Facebook, LinkedIn, Pinterest, X, Instagram (copy link), copy link and native share. */
export function ShareBar({ path, title, image = "/og-image.jpg" }: Props) {
  const [status, setStatus] = useState<Status>("");
  const url = abs(path);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const canNative = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const targets = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "Pinterest", href: `https://www.pinterest.com/pin/create/button/?url=${u}&media=${encodeURIComponent(abs(image))}&description=${t}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  ];

  async function copy(next: Status) {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* clipboard unavailable */ }
      ta.remove();
    }
    setStatus(next);
    window.setTimeout(() => setStatus(""), 3500);
  }

  async function native() {
    try {
      await navigator.share({ title, url });
    } catch {
      /* dismissed by the user */
    }
  }

  return (
    <div className="share" role="group" aria-label="Share this page">
      <span className="share__l">Share</span>
      {canNative && <button type="button" className="share__b" onClick={native}>Share…</button>}
      {targets.map((s) => (
        <a key={s.label} className="share__b" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.label}`}>{s.label}</a>
      ))}
      <button type="button" className="share__b" onClick={() => copy("ig")} aria-label="Copy link to share on Instagram">Instagram</button>
      <button type="button" className="share__b" onClick={() => copy("copied")}>Copy link</button>
      <span className="share__s" role="status" aria-live="polite">
        {status === "copied" && "Link copied."}
        {status === "ig" && "Link copied. Paste it into your Instagram story, bio or message."}
      </span>
    </div>
  );
}
