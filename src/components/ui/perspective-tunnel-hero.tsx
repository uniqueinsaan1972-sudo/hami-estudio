"use client";

import { motion, useTransform, useReducedMotion, useMotionValue, useSpring, useScroll, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "../../lib/router";

export interface TunnelItem {
  /** Path to the JPG fallback, e.g. "/images/hero-a.jpg". -480/-960 WebP variants are used automatically. */
  src: string;
  title: string;
  /** Optional internal route; makes the card a link. */
  href?: string;
  width: number;
  height: number;
}

interface Props {
  items: TunnelItem[];
  eyebrow?: string;
  title?: [string, string];
  hint?: string;
}

interface CardData { item: TunnelItem; cos: number; sin: number; rx: number; ry: number; rot: number; index: number }
interface Stage { width: number; height: number; isMobile: boolean }

const SPRING = { stiffness: 60, damping: 25, mass: 0.5 };

function buildCards(items: TunnelItem[]): CardData[] {
  return items.map((item, i) => {
    const a = i * 137.5 * (Math.PI / 180);
    return { item, cos: Math.cos(a), sin: Math.sin(a), rx: 0.28 + (i % 3) * 0.08, ry: 0.26 + (i % 2) * 0.09, rot: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2), index: i };
  });
}

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);
  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);
  return { x, y };
}

const imgProps = (it: TunnelItem) => {
  const base = it.src.replace(/\.jpg$/, "");
  return { src: `${base}-480.webp`, srcSet: `${base}-480.webp 480w, ${base}-960.webp 960w`, sizes: "(min-width: 768px) 270px, 180px" };
};

function Card({ card, progress, pointer, total, stage }: { card: CardData; progress: MotionValue<number>; pointer: { x: MotionValue<number>; y: MotionValue<number> }; total: number; stage: Stage }) {
  const span = 0.55;
  const start = (card.index / total) * (1 - span);
  const local = useTransform(progress, [start, start + span], [0, 1]);
  const z = useTransform(local, [0, 1], [stage.isMobile ? -1200 : -1700, stage.isMobile ? 350 : 500]);
  const opacity = useTransform(local, [0, 0.18, 0.82, 0.98], [0, 1, 1, 0]);
  const w = stage.isMobile ? Math.max(130, Math.min(180, stage.width * 0.38)) : Math.max(180, Math.min(270, stage.width * 0.18));
  const bx = card.cos * stage.width * card.rx;
  const by = card.sin * stage.height * card.ry;
  const pan = stage.isMobile ? 20 : 45;
  const transform = useTransform([z, pointer.x, pointer.y], ([cz, px, py]: number[]) =>
    `translate3d(calc(-50% + ${bx - px * pan}px), calc(-50% + ${by - py * pan}px), ${cz}px) rotateZ(${card.rot}deg)`
  );
  const { item } = card;
  return (
    <motion.div style={{ width: w, transform, opacity, zIndex: card.index + 1 }} className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/5] select-none will-change-transform">
      <div className="group relative h-full w-full overflow-hidden rounded-sm bg-neutral-900 shadow-2xl shadow-black/80 ring-1 ring-white/15 transition-all duration-500 hover:ring-white/60">
        <img {...imgProps(item)} width={item.width} height={item.height} alt={item.title} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-4">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-white/95">{item.title}</span>
        </div>
        {item.href && <Link href={item.href} className="absolute inset-0 z-10" aria-label={item.title}><span className="sr-only">{item.title}</span></Link>}
      </div>
    </motion.div>
  );
}

/**
 * Scroll-linked perspective tunnel. A tall section holds a sticky 100svh stage; page scrolling drives the
 * camera, so native scrolling is never hijacked (no wheel preventDefault).
 */
export default function PerspectiveTunnelHero({ items, eyebrow = "Portfolio", title = ["INSIDE", "THE WORK."], hint = "Keep scrolling to move through the imagery." }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>({ width: 1440, height: 900, isMobile: false });
  const cards = useRef(buildCards(items)).current;

  useEffect(() => {
    const update = () => setStage({ width: window.innerWidth, height: window.innerHeight, isMobile: window.innerWidth < 768 });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 30, restDelta: 0.0001 });
  const pointer = useCameraParallax(!reduce && !stage.isMobile);
  const titleScale = useTransform(progress, [0, 0.5, 1], [0.75, 1, 1.3]);
  const titleOpacity = useTransform(progress, [0, 0.1, 0.85, 1], [0.3, 1, 1, 0]);
  const hintOpacity = useTransform(progress, [0, 0.1], [1, 0]);

  if (reduce) {
    return (
      <div className="dark mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 py-20 md:grid-cols-3">
        {items.map((it) => (
          <figure key={it.src} className="relative aspect-[4/5] overflow-hidden rounded-sm bg-neutral-900">
            <img {...imgProps(it)} width={it.width} height={it.height} alt={it.title} loading="lazy" className="h-full w-full object-cover" />
            {it.href && <Link href={it.href} className="absolute inset-0" aria-label={it.title}><span className="sr-only">{it.title}</span></Link>}
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div ref={outer} className="dark relative h-[300svh] w-full bg-[#080808] md:h-[340svh]">
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden text-white" style={{ perspective: stage.isMobile ? "900px" : "1200px", transformStyle: "preserve-3d" }}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_55%,transparent_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07)_0%,transparent_70%)]" />
        <div className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-solid border-white/10" />
        <div className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-white/10" />

        <motion.div style={{ scale: titleScale, opacity: titleOpacity }} className="pointer-events-none z-0 flex max-w-xl flex-col items-center px-6 text-center">
          <p className="mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.4em] text-neutral-400">{eyebrow}</p>
          <p className="bg-gradient-to-b from-white via-white to-white/40 bg-clip-text font-serif text-6xl font-medium leading-[0.95] tracking-tight text-transparent sm:text-7xl md:text-8xl" style={{ fontFamily: "var(--serif)" }} role="heading" aria-level={2}>
            {title[0]}<br />{title[1]}
          </p>
        </motion.div>

        <motion.div style={{ opacity: hintOpacity }} className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 px-6 text-center font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
          <span>{hint}</span>
          <div className="h-6 w-px bg-gradient-to-b from-white/70 to-transparent" />
        </motion.div>

        <div className="pointer-events-none absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {cards.map((c) => <Card key={c.item.src} card={c} progress={progress} pointer={pointer} total={cards.length} stage={stage} />)}
        </div>
      </div>
    </div>
  );
}
