"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type HeaderPreviewItem = {
  slug: string;
  name: string;
  src: string;
  video?: string;
  href?: string;
};

export type HeaderPreviewReel = { name: string; src: string; loop: string; film: string };

// Small preview beside an index title. It shows the work under the pointer
// (any element with data-slug). When nothing is, it steps through the list, or
// loops the reel if there is one. The reel opens large, with sound.
export function HeaderPreview({ items, reel }: { items: HeaderPreviewItem[]; reel?: HeaderPreviewReel }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const dialog = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useState(false);
  const [slug, setSlug] = useState(reel ? "" : items[0]?.slug);
  const hasReel = Boolean(reel);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  useEffect(() => {
    let hovering = false;
    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      if (ref.current?.contains(event.target)) {
        hovering = true;
        return;
      }
      const hovered = event.target.closest<HTMLElement>("[data-slug]")?.dataset.slug;
      hovering = Boolean(hovered);
      if (hovered && items.some((item) => item.slug === hovered)) setSlug(hovered);
      else if (hasReel) setSlug("");
    };
    document.addEventListener("pointerover", onPointerOver);
    if (hasReel) return () => document.removeEventListener("pointerover", onPointerOver);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(() => {
      const box = ref.current?.getBoundingClientRect();
      // Skip while hovering, scrolled away, or hidden on small screens.
      if (still || hovering || !box || box.height === 0 || box.bottom < 0) return;
      setSlug((current) => {
        const index = items.findIndex((item) => item.slug === current);
        return items[(index + 1) % items.length].slug;
      });
    }, 4500);

    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      window.clearInterval(timer);
    };
  }, [items, hasReel]);

  const item = items.find((entry) => entry.slug === slug);
  if (reel && !item) {
    return (
      <div ref={ref} className="header-preview">
        <button type="button" onClick={() => setOpen(true)} aria-label={`Play ${reel.name} with sound`}>
          <video src={reel.loop} poster={reel.src} muted autoPlay loop playsInline />
          <span className="header-preview-name">{reel.name}</span>
        </button>
        {open && (
          <dialog
            ref={dialog}
            className="header-preview-dialog"
            aria-label={reel.name}
            onClose={() => setOpen(false)}
            onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
          >
            <video src={reel.film} poster={reel.src} controls autoPlay playsInline />
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close">
              ×
            </button>
          </dialog>
        )}
      </div>
    );
  }
  if (!item) return null;

  const media = (
    <>
      {item.video ? (
        <video key={item.slug} src={item.video} poster={item.src} muted autoPlay loop playsInline />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={item.slug} src={item.src} alt="" />
      )}
      <span className="header-preview-name">{item.name}</span>
    </>
  );

  return (
    <div ref={ref} className="header-preview">
      {item.href ? <Link href={item.href} scroll={false}>{media}</Link> : media}
    </div>
  );
}
