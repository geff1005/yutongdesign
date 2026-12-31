"use client";

import { useEffect, useState } from "react";

// The section titles of a case at the left of the page. A click scrolls to the section.
export function CaseJump({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    // The current section is the last one whose top has passed the upper third of the screen.
    const update = () => {
      const passed = sections.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight / 3
      );
      setActive(passed.at(-1)?.id);
    };
    // A frame later, once the project window is open and has its size.
    const frame = requestAnimationFrame(update);
    // Captured, so that it also hears the project window, which scrolls by itself.
    document.addEventListener("scroll", update, { capture: true, passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", update, { capture: true });
    };
  }, [sections]);

  return (
    <nav className="case-jump" aria-label="Sections">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-current={active === id ? "true" : undefined}
          onClick={() => {
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            document.getElementById(id)?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
          }}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
