"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { FILTER_GROUPS, matchesFilters } from "@/lib/project-filters";
import "./work-browser.css";

export type WorkCard = {
  slug: string;
  title: string;
  year: number;
  line?: string;
  src: string;
  href: string;
};

// Below this width the filters float over the work, so they start closed.
const RAIL_OVERLAYS = "(max-width: 1180px)";
const subscribeToRailWidth = (onChange: () => void) => {
  const query = window.matchMedia(RAIL_OVERLAYS);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// The chosen filters live in the address, so a filtered view can be shared and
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
const ALL_TAGS = FILTER_GROUPS.flatMap((group) => group.tags);

export function WorkBrowser({ cards, header }: { cards: WorkCard[]; header: ReactNode }) {
  const address = useSyncExternalStore(subscribeToAddress, readAddress, () => "");
  const chosen = address.split(",").filter((tag) => ALL_TAGS.includes(tag));
  const railOverlays = useSyncExternalStore(
    subscribeToRailWidth,
    () => window.matchMedia(RAIL_OVERLAYS).matches,
    () => false
  );
  const [railChoice, setRailChoice] = useState<boolean | null>(null);
  const railCollapsed = railChoice ?? railOverlays;
  const shown = cards.filter((card) => matchesFilters(card.slug, chosen));

  const choose = (tags: string[]) => {
    const update = () => {
      const url = new URL(window.location.href);
      if (tags.length > 0) url.searchParams.set("show", tags.join(","));
      else url.searchParams.delete("show");
      window.history.replaceState(null, "", url);
      flushSync(() => listeners.forEach((listener) => listener()));
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) update();
    else document.startViewTransition(update);
  };

  // How many projects a tag would show next to the choices in the other groups.
  const countFor = (tag: string, groupTags: string[]) =>
    cards.filter((card) =>
      matchesFilters(card.slug, [...chosen.filter((t) => !groupTags.includes(t)), tag])
    ).length;

  return (
    <>
      <button
        type="button"
        className={`play-index-fab ${railCollapsed ? "" : "is-open"}`}
        onClick={() => setRailChoice(!railCollapsed)}
        aria-label={railCollapsed ? "Show filters" : "Hide filters"}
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
          aria-label="Project filters"
        >
          <div className="play-category-rail-list">
            <div className="work-rail-count">
              <span aria-live="polite">
                {shown.length} {shown.length === 1 ? "project" : "projects"}
              </span>
              {chosen.length > 0 && (
                <button type="button" onClick={() => choose([])}>
                  Clear
                </button>
              )}
            </div>
            {FILTER_GROUPS.map((group) => (
              <fieldset key={group.heading}>
                <legend>{group.heading}</legend>
                {group.tags.map((tag) => {
                  const active = chosen.includes(tag);
                  const count = countFor(tag, group.tags);
                  return (
                    <button
                      key={tag}
                      type="button"
                      className={`play-category-rail-pill ${active ? "is-active" : ""}`}
                      aria-pressed={active}
                      disabled={count === 0 && !active}
                      onClick={() =>
                        choose(active ? chosen.filter((t) => t !== tag) : [...chosen, tag])
                      }
                    >
                      <span>{tag}</span>
                      <span>{count}</span>
                    </button>
                  );
                })}
              </fieldset>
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
          {shown.length === 0 && (
            <p className="work-empty">
              No project has all of these.{" "}
              <button type="button" onClick={() => choose([])}>
                Clear filters
              </button>
            </p>
          )}
        </div>
      </div>
    </>
  );
}
