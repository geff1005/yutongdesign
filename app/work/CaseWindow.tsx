"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// A project over the Projects page. The clip of its card grows into the first screen.
// A click outside, Escape, the button or the browser's back button returns to the list.
export function CaseWindow({ slug, title, children }: { slug: string; title: string; children: ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement | null>(null);
  const closing = useRef(false);
  const cursor = useRef<HTMLDivElement | null>(null);

  // Over the space outside the window, the pointer becomes the same cross as in Crafts.
  const moveCursor = (event: MouseEvent<HTMLDialogElement>) => {
    const mark = cursor.current;
    if (!mark) return;
    mark.style.setProperty("--cursor-x", `${event.clientX}px`);
    mark.style.setProperty("--cursor-y", `${event.clientY}px`);
    mark.dataset.visible = String(event.target === event.currentTarget);
  };

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const root = document.documentElement;
    dialog.showModal();
    root.style.overflow = "hidden";

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const card = document.querySelector<HTMLElement>(`.work-tile[data-slug="${slug}"] .work-tile-media`);
    const media = dialog.querySelector<HTMLElement>(".case-hero-image-wrap, .locked-frame");
    const from = card?.getBoundingClientRect();
    const seen = from && from.bottom > 0 && from.top < window.innerHeight;
    if (!still && media && card && from && seen) {
      const to = media.getBoundingClientRect();
      const clip = media.querySelector("video");
      if (clip) clip.currentTime = card.querySelector("video")?.currentTime ?? 0;
      media.animate(
        [
          {
            transformOrigin: "0 0",
            transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`,
          },
          { transformOrigin: "0 0", transform: "none" },
        ],
        { duration: 560, easing: EASE }
      );
    }
    return () => {
      root.style.overflow = "";
    };
  }, [slug]);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    const fade = ref.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" });
    if (fade) fade.onfinish = () => router.back();
    else router.back();
  };

  return (
    <dialog
      ref={ref}
      className="case-window"
      aria-label={title}
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => event.target === event.currentTarget && close()}
      onMouseMove={moveCursor}
      onMouseOver={moveCursor}
      onMouseLeave={() => cursor.current && (cursor.current.dataset.visible = "false")}
    >
      <button type="button" className="case-window-close" onClick={close} aria-label="Close project">
        ×
      </button>
      <div ref={cursor} className="play-preview-cursor" data-visible="false" aria-hidden>
        <span>
          <span />
          <span />
        </span>
      </div>
      <div className="case-study case-window-sheet">{children}</div>
    </dialog>
  );
}
