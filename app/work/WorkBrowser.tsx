"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { CATEGORIES, inCategory } from "@/lib/project-filters";
import "./work-browser.css";

export type WorkCard = {
  slug: string;
  title: string;
  year: number;
  line?: string;
  src: string;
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
const readAddress = () => new URLSearchParams(window.location.search).get("show") ?? "";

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
      <button
        type="button"
        className={`play-index-fab ${railCollapsed ? "" : "is-open"}`}
        onClick={() => setRailChoice(!railCollapsed)}
        aria-label={railCollapsed ? "Show categories" : "Hide categories"}
        aria-expanded={!railCollapsed}
      >
        <span className="play-rail-toggle-art" data-mode={railCollapsed ? "index" : "close"} aria-hidden>
          <span />
          <span />
          <span />
          <span />
        </span>
      </button>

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
            {shown.map((card, index) => (
              <Link
                key={card.slug}
                href={card.href}
                className="work-tile"
                data-slug={card.slug}
                style={{ viewTransitionName: `work-${card.slug}` }}
              >
                <div className="work-tile-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.src} alt="" loading={index < 6 ? "eager" : "lazy"} />
                </div>
                <h2>
                  {card.title} <span>{card.year}</span>
                </h2>
                <p>{card.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
