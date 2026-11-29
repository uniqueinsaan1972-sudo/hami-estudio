import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/hooks";

/**
 * Human typewriter caption: types once when scrolled into view, with uneven keystroke timing
 * (a little slower after spaces) and a soft blinking caret. Shows full text at once for reduced motion.
 */
export function Typewriter({ text, delay = 800 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = prefersReducedMotion();
  const [seen, setSeen] = useState(reduce);
  const [n, setN] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (seen) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  useEffect(() => {
    if (!seen || n >= text.length) return;
    const prev = text.charAt(n - 1);
    const wait = n === 0 ? delay : (prev === " " ? 110 : 50) + Math.random() * 70;
    const t = window.setTimeout(() => setN((v) => v + 1), wait);
    return () => window.clearTimeout(t);
  }, [seen, n, text, delay]);

  const done = n >= text.length;
  return (
    <span ref={ref} className="tw" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <i className={`tw__c${done ? " is-done" : ""}`} aria-hidden="true" />
    </span>
  );
}
