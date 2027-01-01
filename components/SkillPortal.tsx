"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import "./skill-portal.css";

const EDGE = 16;
const GAP = 8;
const NAV = 80;
const WIDTH = 280;
const ROW = 60;
const MAX_HEIGHT = 376;

// A skill that opens a small card of the projects it was used in, each linking to its page.
export function SkillPortal({ skill, projects }: { skill: string; projects: { slug: string; title: string }[] }) {
  const [place, setPlace] = useState<CSSProperties | null>(null);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!place) return;
    const close = () => setPlace(null);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      button.current?.focus();
    };
    // A tap, click or Tab that lands anywhere else closes the card.
    const onAway = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onAway);
    document.addEventListener("focusin", onAway);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onAway);
      document.removeEventListener("focusin", onAway);
      window.removeEventListener("resize", close);
    };
  }, [place]);

  // The card sits below the skill, or above it when there is no room below.
  const toggle = () => {
    if (place) return setPlace(null);
    const box = button.current!.getBoundingClientRect();
    const height = Math.min(projects.length * ROW + 12, MAX_HEIGHT);
    const below = window.innerHeight - box.bottom - GAP - EDGE;
    const above = box.top - GAP - NAV;
    const up = below < height && above > below;
    const left = Math.max(Math.min(box.left, document.documentElement.clientWidth - EDGE - WIDTH), EDGE);
    setPlace({
      width: WIDTH,
      maxHeight: Math.max(Math.min(height, up ? above : below), ROW * 2.5),
      left: left - box.left,
      [up ? "bottom" : "top"]: `calc(100% + ${GAP}px)`,
    });
  };

  return (
    <li className="skill-portal" ref={root}>
      <button type="button" ref={button} aria-expanded={!!place} onClick={toggle}>
        {skill}
      </button>
      {place && (
        <ul className="skill-portal-card" style={place} aria-label={`Projects that used ${skill}`}>
          {projects.map(({ slug, title }) => (
            <li key={slug}>
              <Link href={`/work/${slug}`}>
                <img src={`/work/loops/${slug}.jpg`} alt="" width={64} height={48} />
                {title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
