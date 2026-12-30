"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import type { StoryImage, StoryParagraph } from "@/lib/artist";
import "./art-story.css";

const GAP = 12;
const EDGE = 16;
const NAV = 80;
const CAPTION = 64;

// A short story whose highlighted phrases each open the picture that proves them:
// on hover with a mouse, on tap with a finger, on Enter or Space from the keyboard.
export function ArtStory({ paragraphs }: { paragraphs: StoryParagraph[] }) {
  return (
    <div className="art-story">
      {paragraphs.map((parts, index) => (
        <p key={index}>
          {parts.map((part) =>
            typeof part === "string" ? part : <Proof key={part.src} image={part} />,
          )}
        </p>
      ))}
    </div>
  );
}

function Proof({ image }: { image: StoryImage }) {
  const [place, setPlace] = useState<CSSProperties | null>(null);
  const [pinned, setPinned] = useState(false);

  const close = () => {
    setPlace(null);
    setPinned(false);
  };

  useEffect(() => {
    if (!place) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    // Touch has no pointerleave, so a tap anywhere else closes the picture.
    const onDown = (event: globalThis.PointerEvent) => {
      if (!(event.target as Element).closest(".art-proof.is-open")) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", close);
    };
  }, [place]);

  // The card sits above the phrase, or below it when the menu bar is in the way.
  const open = (phrase: HTMLElement) => {
    const box = phrase.getBoundingClientRect();
    const viewport = document.documentElement.clientWidth;
    const scale = Math.min(340 / image.width, 360 / image.height, (viewport - EDGE * 2) / image.width);
    const width = Math.round(image.width * scale);
    const height = Math.round(image.height * scale) + CAPTION;
    const left = Math.min(
      Math.max(box.left + box.width / 2 - width / 2, EDGE),
      viewport - EDGE - width,
    );
    const above = box.top - height - GAP > NAV;
    setPlace({
      width,
      left: left - box.left,
      [above ? "bottom" : "top"]: `calc(100% + ${GAP}px)`,
      transformOrigin: `${box.left + box.width / 2 - left}px ${above ? "100%" : "0%"}`,
    });
  };

  const onEnter = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "mouse" && !place) {
      open(event.currentTarget.firstElementChild as HTMLElement);
    }
  };
  const onLeave = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "mouse" && !pinned) close();
  };
  const onTab = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === "Tab" && !image.href) close();
  };

  const caption = (
    <span className="art-proof-caption">
      {image.caption}
      {image.href && <span aria-hidden="true"> →</span>}
    </span>
  );

  return (
    <span
      className={place ? "art-proof is-open" : "art-proof"}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onKeyDown={onTab}
    >
      <button
        type="button"
        aria-expanded={place !== null}
        onClick={(event) => {
          if (pinned) return close();
          setPinned(true);
          if (!place) open(event.currentTarget);
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt="" loading="lazy" />
        {image.text}
      </button>
      {place && (
        <span className="art-proof-card" style={place}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.caption} width={image.width} height={image.height} />
          {image.href ? <Link href={image.href}>{caption}</Link> : caption}
        </span>
      )}
    </span>
  );
}
