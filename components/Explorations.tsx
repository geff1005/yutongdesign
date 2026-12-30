"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CATEGORY_LABEL, PLAY_ITEMS, type PlayItem } from "@/lib/play";

/**
 * Visual playground — Bending Spoons hero-style CTA.
 *
 * Mirrors the public Bending Spoons hero pattern: DOM cards placed around a
 * CSS 3D cylinder with GSAP. The cards themselves become trapezoids through
 * perspective rather than through clip-path hacks.
 */

// Works that hold up in the portrait card. `at` keeps the subject in frame,
// `image` and `video` replace the thumbnail and clip, `motion` plays the clip
// instead of the still.
const PLAYGROUND_POOL: { slug: string; at?: string; image?: string; video?: string; motion?: boolean }[] = [
  { slug: "fuzzy-material", motion: true },
  { slug: "3d-iridescent-wave", motion: true },
  { slug: "meta-station-lock-screen", image: "/play/highlights/meta-station-portrait.jpg", video: "/play/highlights/meta-station-portrait.mp4", motion: true },
  { slug: "beginning-of-winter", at: "18% 50%" },
  { slug: "scfa-motion-study", at: "100% 50%", motion: true },
  { slug: "digital-taihu", at: "50% 0%", image: "/craft/digital-taihu/500.jpg" },
  { slug: "3d-crystals" },
  { slug: "3d-organic-green", at: "60% 50%" },
  { slug: "mercury-records", at: "98% 50%" },
  { slug: "merry-christmas-mr-lawrence", at: "34% 50%" },
  { slug: "botanictrum-film", at: "45% 50%" },
  { slug: "interaction-synth-hands", at: "100% 50%" },
  { slug: "lantern-festival-genai", at: "8% 50%" },
  { slug: "healmove-film", at: "60% 50%" },
  { slug: "design-futures-symposium" },
  { slug: "graphic-bauhaus-letters", at: "48% 50%" },
  { slug: "graphic-bauhaus-exhibit", at: "100% 50%" },
  { slug: "graphic-nms-sp307" },
  { slug: "white-deer", at: "72% 50%" },
  { slug: "portrait-red-blue", at: "45% 50%" },
  { slug: "illustration-pink-figure", at: "45% 50%" },
  { slug: "illustration-yellow-black-pop" },
  { slug: "photo-blue-spotlight" },
  { slug: "photo-light-painting", at: "55% 50%" },
  { slug: "photo-moon-figure", at: "70% 50%" },
  { slug: "craft-paper-collage" },
  { slug: "craft-blank-canvas" },
  { slug: "installation-eyeballs", at: "50% 100%" },
];
const CARD_COUNT = 10;
const MOTION_COUNT = 3;

type Pick = { item: PlayItem; at?: string; image: string; video?: string; motion: boolean };

function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function randomPicks(): Pick[] {
  const pool = shuffle(
    PLAYGROUND_POOL.flatMap(({ slug, at, image, video, motion }) => {
      const item = PLAY_ITEMS.find((entry) => entry.slug === slug);
      const still = image ?? item?.thumbnail ?? item?.src;
      return item && still ? [{ item, at, image: still, video: video ?? item.videoSrc, motion: Boolean(motion) }] : [];
    }),
  );
  const moving = pool.filter((pick) => pick.motion).slice(0, MOTION_COUNT);
  const still = pool.filter((pick) => !pick.motion).slice(0, CARD_COUNT - moving.length);
  return shuffle([...moving, ...still]);
}

function previewHref(item: PlayItem) {
  return item.hasDetail ? `/craft/${item.slug}` : "/craft";
}

export function Explorations() {
  // Chosen in the browser, so every visit shows a different set.
  const [items, setItems] = useState<Pick[]>([]);
  const [layoutKey, setLayoutKey] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setItems(randomPicks()), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window.addEventListener !== "function") return;

    let timeout: ReturnType<typeof setTimeout>;
    const refreshLayout = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => setLayoutKey((key) => key + 1), 160);
    };

    window.addEventListener("resize", refreshLayout);
    window.addEventListener("orientationchange", refreshLayout);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", refreshLayout);
      window.removeEventListener("orientationchange", refreshLayout);
    };
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!header || !stage || !ring || items.length < 2) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      ring.querySelectorAll(".playground-cylinder-card"),
    );
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setupCarousel = (radiusDivisor: number) => {
      const radius = window.innerWidth / radiusDivisor;
      gsap.set(cards, {
        rotateY: (i) => i * (-360 / cards.length),
        transformOrigin: `50% 50% ${radius}px`,
        z: -radius,
        backfaceVisibility: "hidden",
      });

      const canAnimate =
        typeof window.requestAnimationFrame === "function" ||
        typeof window.setTimeout === "function";

      if (!canAnimate) {
        gsap.set(header, { opacity: 1, y: 0 });
        gsap.set(stage, {
          opacity: 1,
          y: 0,
          filter: "blur(0px) grayscale(0%)",
        });
        gsap.set(ring, { rotationY: 45 });
        return () => undefined;
      }

      gsap.set(ring, { rotationY: 0 });

      let tl: gsap.core.Timeline | undefined;
      let hasPlayed = false;
      const playOnce = () => {
        if (hasPlayed) return;
        hasPlayed = true;
        tl = gsap
          .timeline()
          .fromTo(
            header,
            { opacity: 0, y: 34 },
            { opacity: 1, y: 0, duration: 0.95, ease: "power2.out" },
          )
          .fromTo(
            stage,
            { opacity: 0, y: 96, filter: "blur(1.5px) grayscale(36%)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px) grayscale(0%)",
              duration: 1.05,
              ease: "power2.out",
            },
            "<",
          )
          .to(
            ring,
            {
              rotationY: 45,
              duration: reduceMotion ? 0 : 3,
              ease: "circ.out",
            },
            "<",
          )
          .to(
            ring,
            {
              rotationY: 360,
              duration: reduceMotion ? 0 : 48,
              ease: "none",
              repeat: reduceMotion ? 0 : -1,
            },
            reduceMotion ? ">" : "<70%",
          );
      };

      const isStageVisible = () => {
        const rect = stage.getBoundingClientRect();
        return rect.top < window.innerHeight * 1.36 && rect.bottom > 0;
      };

      if (isStageVisible()) {
        playOnce();
        return () => tl?.kill();
      }

      const checkVisibility = () => {
        if (isStageVisible()) {
          playOnce();
        }
      };

      const canObserve = typeof IntersectionObserver === "function";
      const canListen = typeof window.addEventListener === "function";
      const raf =
        typeof window.requestAnimationFrame === "function"
          ? window.requestAnimationFrame(checkVisibility)
          : undefined;
      const delayedCheck =
        typeof window.setTimeout === "function"
          ? window.setTimeout(checkVisibility, 450)
          : undefined;

      if (!canObserve && !canListen) {
        gsap.set(header, { opacity: 1, y: 0 });
        gsap.set(stage, {
          opacity: 1,
          y: 0,
          filter: "blur(0px) grayscale(0%)",
        });
        gsap.set(ring, { rotationY: 45 });
        return () => tl?.kill();
      }

      let observer: IntersectionObserver | undefined;
      if (canObserve) {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry?.isIntersecting) {
              playOnce();
              observer?.disconnect();
            }
          },
          {
            threshold: 0.01,
            rootMargin: "0px 0px 42% 0px",
          },
        );
      }

      observer?.observe(stage);
      window.addEventListener("scroll", checkVisibility, { passive: true });
      window.addEventListener("resize", checkVisibility);
      return () => {
        if (typeof raf === "number") window.cancelAnimationFrame(raf);
        if (typeof delayedCheck === "number") window.clearTimeout(delayedCheck);
        window.removeEventListener("scroll", checkVisibility);
        window.removeEventListener("resize", checkVisibility);
        observer?.disconnect();
        tl?.kill();
      };
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => setupCarousel(2.5));
    mm.add("(max-width: 767px)", () => setupCarousel(0.75));

    return () => mm.revert();
  }, [items.length, layoutKey]);

  return (
    <section className="explorations-arc-section" id="play">
      <div className="explorations-arc-inner">
        <div
          className="explorations-arc-header"
          ref={headerRef}
        >
          <h2 className="section-heading">
            Crafts
          </h2>
          <Link
            className="view-all-btn explorations-cta"
            href="/craft"
            scroll
          >
            <span className="btn-gradient-ring" />
            <span className="btn-inner">
              Enter crafts <span aria-hidden>→</span>
            </span>
          </Link>
        </div>

        <div className="playground-cylinder-shell" role="list" ref={stageRef}>
          <div className="playground-cylinder-ring" ref={ringRef}>
          {items.map(({ item, at, image, video, motion }) => {
            const label = item.name ?? CATEGORY_LABEL[item.category];
            const href = previewHref(item);
            return (
              <Link
                key={item.slug}
                role="listitem"
                href={href}
                className="playground-cylinder-card"
                aria-label={label}
              >
                {motion && video ? (
                  <video
                    src={video}
                    poster={image}
                    style={{ objectPosition: at }}
                    className="playground-cylinder-img playground-cylinder-video"
                    muted
                    autoPlay
                    loop
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    aria-hidden="true"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={image}
                    alt=""
                    style={{ objectPosition: at }}
                    className="playground-cylinder-img"
                    loading="eager"
                  />
                )}
              </Link>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
