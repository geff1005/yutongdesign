"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { HeroAsciiField } from "@/components/HeroAsciiField";
import { ModelViewer } from "@/components/ModelViewer";
import type { PlayItem } from "@/lib/play";

export function CraftGallery({ items }: { items: PlayItem[] }) {
  const [activeItem, setActiveItem] = useState<PlayItem | null>(null);

  return (
    <>
      <ul className="craft-grid">
        {items.map((item) => (
          <li key={item.slug} className="craft-item">
            <CraftCard item={item} onOpen={() => setActiveItem(item)} />
            <div className="craft-caption">
              <span className="craft-name">{item.name}</span>
              <span className="craft-meta">
                {isLive(item) && <span className="craft-live">Live</span>}
                {item.year}
              </span>
            </div>
            {isLive(item) && item.description && (
              <p className="craft-note">{item.description}</p>
            )}
          </li>
        ))}
      </ul>

      {activeItem && (
        <CraftDialog item={activeItem} onClose={() => setActiveItem(null)} />
      )}
    </>
  );
}

function isLive(item: PlayItem) {
  return item.kind === "model" || item.kind === "ascii" || item.kind === "spline";
}

function CraftCard({ item, onOpen }: { item: PlayItem; onOpen: () => void }) {
  const style = {
    aspectRatio: (item.aspectRatio ?? "1/1").replace("/", " / "),
  } as CSSProperties;

  if (item.kind === "model" && item.modelSrc) {
    return (
      <div className="craft-frame craft-frame-model" style={style}>
        <ModelViewer
          src={item.modelSrc}
          poster={item.thumbnail}
          title={item.name ?? ""}
        />
      </div>
    );
  }

  if (item.kind === "ascii") {
    return (
      <div className="craft-frame craft-frame-ascii" style={style}>
        <HeroAsciiField ambient />
      </div>
    );
  }

  if (item.hasDetail) {
    return (
      <Link
        href={`/craft/${item.slug}`}
        className="craft-frame craft-frame-link"
        style={style}
        aria-label={`Open ${item.name}`}
      >
        <CraftStill item={item} />
      </Link>
    );
  }

  return (
    <button
      type="button"
      className="craft-frame craft-frame-link"
      style={style}
      onClick={onOpen}
      aria-label={`Open ${item.name}`}
    >
      {item.kind === "video" ? <LoopVideo item={item} /> : <CraftStill item={item} />}
    </button>
  );
}

function CraftStill({ item }: { item: PlayItem }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.src ?? item.thumbnail} alt="" className="craft-media" loading="lazy" />
  );
}

/** Loops only while on screen, and stays on its poster under reduced motion. */
function LoopVideo({ item }: { item: PlayItem }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={item.videoSrc}
      poster={item.thumbnail}
      className="craft-media"
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

function CraftDialog({ item, onClose }: { item: PlayItem; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    ref.current?.showModal();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="craft-dialog"
      aria-label={item.name}
      data-lenis-prevent
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
    >
      <div className="craft-dialog-body">
        <DialogMedia item={item} />
        <div className="craft-dialog-text">
          <div>
            <h2 className="craft-dialog-title">{item.name}</h2>
            {item.description && <p>{item.description}</p>}
          </div>
          <div className="craft-dialog-actions">
            {item.projectHref && <Link href={item.projectHref}>View case</Link>}
            <button type="button" onClick={() => ref.current?.close()}>
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function DialogMedia({ item }: { item: PlayItem }): ReactNode {
  if (item.previewEmbedUrl) {
    return (
      <iframe
        src={item.previewEmbedUrl}
        title={item.name}
        className="craft-dialog-embed"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  }
  if (item.kind === "video") {
    return (
      <video
        src={item.previewVideoSrc ?? item.videoSrc}
        poster={item.thumbnail}
        className="craft-dialog-media"
        autoPlay
        muted
        loop
        playsInline
        controls
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={item.src} alt={item.name ?? ""} className="craft-dialog-media" />;
}
