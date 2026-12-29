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

// Small preview beside an index title. It shows the work under the pointer
// (any element with data-slug) and steps through the list when nothing is.
export function HeaderPreview({ items }: { items: HeaderPreviewItem[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [slug, setSlug] = useState(items[0]?.slug);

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
    };
    document.addEventListener("pointerover", onPointerOver);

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
  }, [items]);

  const item = items.find((entry) => entry.slug === slug);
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
      {item.href ? <Link href={item.href}>{media}</Link> : media}
    </div>
  );
}
