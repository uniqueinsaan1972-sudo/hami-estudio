import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Router, useRoute } from "./lib/router";
import { prefersReducedMotion } from "./lib/hooks";
import { initSmoothScroll } from "./lib/smooth";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import HamiEstudioIntro from "./components/HamiEstudioIntro";
import { WhatsAppButton } from "./components/WhatsAppButton";
import Home from "./pages/Home";
import { useSeo } from "./lib/seo";

const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Studio = lazy(() => import("./pages/Studio"));
const Contact = lazy(() => import("./pages/Contact"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Faq = lazy(() => import("./pages/Faq"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Area = lazy(() => import("./pages/Area"));
const NotFound = lazy(() => import("./pages/NotFound"));

const SEEN_KEY = "hami:intro-seen";

function shouldPlayIntro(): boolean {
  if (typeof window === "undefined") return false;
  if (window.location.pathname !== "/") return false;
  if (prefersReducedMotion()) return false;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true;
  }
}

function Routes({ ready, fast }: { ready: boolean; fast: boolean }) {
  const { path } = useRoute();
  const clean = path.replace(/\/+$/, "") || "/";
  let view;
  if (clean === "/") view = <Home ready={ready} fast={fast} />;
  else if (clean === "/projects") view = <Projects />;
  else if (clean.startsWith("/projects/")) view = <ProjectDetail slug={clean.slice(10)} />;
  else if (clean === "/services") view = <Services />;
  else if (clean.startsWith("/services/")) view = <ServiceDetail slug={clean.slice(10)} />;
  else if (clean === "/studio") view = <Studio />;
  else if (clean === "/contact") view = <Contact />;
  else if (clean === "/terms") view = <Terms />;
  else if (clean === "/privacy") view = <Privacy />;
  else if (clean === "/faq") view = <Faq />;
  else if (clean === "/architects-in-lahore" || clean === "/architects-in-gujrat") view = <Area slug={clean.slice(1)} />;
  else if (clean === "/blog") view = <Blog />;
  else if (clean.startsWith("/blog/")) view = <BlogPost slug={clean.slice(6)} />;
  else view = <NotFound />;
  return (
    <div key={clean} className="page-fade">
      <Suspense fallback={<div style={{ minHeight: "100svh" }} />}>{view}</Suspense>
    </div>
  );
}

function Shell() {
  const { path } = useRoute();
  useSeo();
  const [intro, setIntro] = useState(shouldPlayIntro);
  const [ready, setReady] = useState(!intro);
  const fast = !intro;

  const lift = useCallback(() => setReady(true), []);
  const done = useCallback(() => {
    setReady(true);
    setIntro(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    const replay = () => {
      if (prefersReducedMotion()) return;
      window.scrollTo(0, 0);
      setIntro(true);
    };
    window.addEventListener("hami:replay-intro", replay);
    return () => window.removeEventListener("hami:replay-intro", replay);
  }, []);

  useEffect(() => {
    if (!intro) {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
    }
  }, [intro]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header overHero={path === "/"} />
      <div id="main">
        <Routes ready={ready} fast={fast} />
      </div>
      <Footer />
      <WhatsAppButton />
      {intro && <HamiEstudioIntro onLift={lift} onDone={done} />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Shell />
    </Router>
  );
}
