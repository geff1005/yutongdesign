"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { AgentButton } from "@/components/AgentButton";
import { LOCKED } from "@/lib/locked";
import { CATEGORIES, inCategory } from "@/lib/project-filters";
import "./work-browser.css";

export type WorkCard = {
  slug: string;
  title: string;
  year: number;
  line?: string;
  src: string;
  video: string;
  href: string;
};

// Below this width the categories float over the work, so they start closed.
const RAIL_OVERLAYS = "(max-width: 1180px)";
const subscribeToRailWidth = (onChange: () => void) => {
  const query = window.matchMedia(RAIL_OVERLAYS);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// The chosen category lives in the address, so a filtered view can be shared and
// is still there after opening a project and going back.
const listeners = new Set<() => void>();
const subscribeToAddress = (onChange: () => void) => {
  listeners.add(onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("popstate", onChange);
  };
};
// While a project is open over the list the address is the project's, so the last choice stays.
let lastChoice = "";
const readAddress = () => {
  if (window.location.pathname === "/work") {
    lastChoice = new URLSearchParams(window.location.search).get("show") ?? "";
  }
  return lastChoice;
};

// Plays only while the card is on screen, and stays a still for reduced motion.
function CardLoop({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden />;
}

export function WorkBrowser({ cards, header }: { cards: WorkCard[]; header: ReactNode }) {
  const address = useSyncExternalStore(subscribeToAddress, readAddress, () => "");
  const chosen = CATEGORIES.includes(address) ? address : "";
  const railOverlays = useSyncExternalStore(
    subscribeToRailWidth,
    () => window.matchMedia(RAIL_OVERLAYS).matches,
    () => false
  );
  const [railChoice, setRailChoice] = useState<boolean | null>(null);
  const railCollapsed = railChoice ?? railOverlays;
  const shown = chosen ? cards.filter((card) => inCategory(card.slug, chosen)) : cards;

  const choose = (category: string) => {
    const update = () => {
      const url = new URL(window.location.href);
      if (category) url.searchParams.set("show", category);
      else url.searchParams.delete("show");
      window.history.replaceState(null, "", url);
      flushSync(() => listeners.forEach((listener) => listener()));
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) update();
    else document.startViewTransition(update);
  };

  return (
    <>
      <AgentButton
        open={!railCollapsed}
        label={railCollapsed ? "Show categories" : "Hide categories"}
        onClick={() => setRailChoice(!railCollapsed)}
      />

      <div className={`play-dashboard-shell ${railCollapsed ? "is-rail-collapsed" : ""}`}>
        <aside
          className={`play-category-rail work-rail ${railChoice === null ? "is-default" : ""}`}
          aria-label="Project categories"
        >
          <div className="play-category-rail-list">
            {["", ...CATEGORIES].map((category) => (
              <button
                key={category}
                type="button"
                className={`play-category-rail-pill ${chosen === category ? "is-active" : ""}`}
                aria-pressed={chosen === category}
                onClick={() => choose(category)}
              >
                <span>{category || "All"}</span>
                <span>
                  {category ? cards.filter((card) => inCategory(card.slug, category)).length : cards.length}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <div className="play-dashboard-main">
          {header}
          <div className="work-grid">
            {shown.map((card) => (
              <Link
                key={card.slug}
                href={card.href}
                scroll={false}
                className="work-tile"
                data-slug={card.slug}
                style={{ viewTransitionName: `work-${card.slug}` }}
              >
                <div className="work-tile-media">
                  <CardLoop src={card.video} poster={card.src} />
                </div>
                <h2>
                  {card.title} <span>{card.year}</span>
                </h2>
                <p>{card.line}</p>
              </Link>
            ))}
          </div>
          {!chosen && (
            <section className="work-locked" aria-labelledby="in-progress">
              <h2 id="in-progress">In progress</h2>
              <ul>
                {LOCKED.map((work) => (
                  <li key={work.slug}>
                    {/* A plain link: the work is a whole page of its own. */}
                    <a href={`/locked/${work.slug}`}>
                      <svg viewBox="0 0 16 16" width="16" height="16" role="img" aria-label="Locked">
                        <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        <rect x="3" y="7" width="10" height="7" rx="2" fill="currentColor" />
                      </svg>
                      <span>{work.title}</span>
                      <small>{work.line}</small>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
