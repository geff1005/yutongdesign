"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  CATEGORY_LABEL,
  type PlayCategory,
  type PlayItem,
} from "@/lib/play";
import { HeaderPreview } from "@/components/HeaderPreview";

type PlayGroup = {
  category: PlayCategory;
  items: PlayItem[];
};

type Props = {
  groups: PlayGroup[];
};

type CursorPoint = {
  x: number;
  y: number;
};

type FlatPlayItem = {
  item: PlayItem;
  category: PlayCategory;
  categoryStart: boolean;
  index: number;
};

type PackedColumnItem = FlatPlayItem & {
  columnIndex: number;
  rowIndex: number;
};

// Below this width the category index floats over the work, so it starts closed.
const RAIL_OVERLAYS = "(max-width: 1180px)";
const subscribeToRailWidth = (onChange: () => void) => {
  const query = window.matchMedia(RAIL_OVERLAYS);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function PlayGallery({ groups }: Props) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const seenSlugsRef = useRef<Set<string>>(new Set());
  const revealTimersRef = useRef<number[]>([]);
  const activeCategoryLockRef = useRef<number | null>(null);
  const [activeItem, setActiveItem] = useState<PlayItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<PlayCategory>(
    groups[0]?.category ?? "3d-art"
  );
  const railOverlays = useSyncExternalStore(
    subscribeToRailWidth,
    () => window.matchMedia(RAIL_OVERLAYS).matches,
    () => false
  );
  const [railChoice, setRailChoice] = useState<boolean | null>(null);
  const railCollapsed = railChoice ?? railOverlays;
  const [columnCount, setColumnCount] = useState(3);
  const [revealedDelays, setRevealedDelays] = useState<Record<string, number>>(
    {}
  );
  const [revealingSlugs, setRevealingSlugs] = useState<Record<string, boolean>>(
    {}
  );
  const [cursor, setCursor] = useState<CursorPoint>({ x: -80, y: -80 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorPressed, setCursorPressed] = useState(false);

  const flatItems = useMemo<FlatPlayItem[]>(() => {
    let index = 0;
    return groups.flatMap((group) =>
      group.items.map((item, itemIndex) => ({
        item,
        category: group.category,
        categoryStart: itemIndex === 0,
        index: index++,
      }))
    );
  }, [groups]);
  const previews = useMemo(
    () =>
      flatItems.flatMap(({ item }) => {
        const src = item.src ?? item.thumbnail;
        return src
          ? [{ slug: item.slug, name: item.name ?? "", src, video: item.videoSrc }]
          : [];
      }),
    [flatItems]
  );
  const playColumns = useMemo(
    () => packItemsIntoColumns(flatItems, columnCount),
    [flatItems, columnCount]
  );

  const scheduleRevealCleanup = useCallback(
    (reveals: Array<{ slug: string; delay: number; duration: number }>) => {
      if (reveals.length === 0) return;

      setRevealingSlugs((current) => {
        const next = { ...current };
        reveals.forEach(({ slug }) => {
          next[slug] = true;
        });
        return next;
      });

      reveals.forEach(({ slug, delay, duration }) => {
        const timer = window.setTimeout(() => {
          setRevealingSlugs((current) => {
            if (!current[slug]) return current;
            const next = { ...current };
            delete next[slug];
            return next;
          });
        }, delay + duration + 180);
        revealTimersRef.current.push(timer);
      });
    },
    []
  );

  const revealSlugs = useCallback(
    (slugs: string[], baseDelay = 0) => {
      const reveals: Array<{ slug: string; delay: number; duration: number }> =
        [];

      slugs.forEach((slug, index) => {
        if (seenSlugsRef.current.has(slug)) return;
        const delay = baseDelay + index * 22;
        const duration = 1200 + (index % 4) * 120;
        seenSlugsRef.current.add(slug);
        reveals.push({ slug, delay, duration });
      });

      if (reveals.length === 0) return;

      setRevealedDelays((current) => {
        const next = { ...current };
        reveals.forEach(({ slug, delay }) => {
          next[slug] = delay;
        });
        return next;
      });

      scheduleRevealCleanup(reveals);
    },
    [scheduleRevealCleanup]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const initialSlugs = flatItems
      .slice(0, Math.min(12, flatItems.length))
      .map(({ item }) => item.slug);
    revealSlugs(initialSlugs, 0);
  }, [flatItems, revealSlugs]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const updateColumns = (width: number) => {
      const next = width < 640 ? 1 : width < 1024 ? 2 : 3;
      setColumnCount((current) => (current === next ? current : next));
    };
    updateColumns(grid.getBoundingClientRect().width);

    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) updateColumns(entry.contentRect.width);
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealTimers = revealTimersRef.current;
    return () => {
      revealTimers.forEach((timer) => window.clearTimeout(timer));
      if (activeCategoryLockRef.current !== null) {
        window.clearTimeout(activeCategoryLockRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(
      grid.querySelectorAll<HTMLButtonElement>(".play-tile-link")
    ).filter((card) => {
      const slug = card.dataset.slug;
      return slug ? !seenSlugsRef.current.has(slug) : false;
    });
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const enteringCards = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLButtonElement)
          .sort(
            (a, b) =>
              a.getBoundingClientRect().top - b.getBoundingClientRect().top
          );
        const enteringSlugs = enteringCards
          .map((card) => card.dataset.slug)
          .filter((slug): slug is string =>
            Boolean(slug && !seenSlugsRef.current.has(slug))
          );

        if (enteringSlugs.length === 0) return;
        revealSlugs(enteringSlugs, 0);
        enteringCards.forEach((card) => observer.unobserve(card));
      },
      { rootMargin: "0px 0px 140% 0px", threshold: 0.01 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [playColumns, revealSlugs]);

  useEffect(() => {
    const sections = groups
      .map((group) => document.getElementById(`cat-${group.category}`))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.id.replace("cat-", "") as
          | PlayCategory
          | undefined;
        if (activeCategoryLockRef.current !== null) return;
        if (id) setActiveCategory(id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.08, 0.2, 0.4] }
    );

    // At the top several categories share the first row: keep the first one.
    const onScroll = () => {
      if (window.scrollY < 40 && activeCategoryLockRef.current === null) {
        setActiveCategory(groups[0].category);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [groups]);

  useEffect(() => {
    if (!activeItem) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveItem(null);
    };

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem]);

  const scrollToCategory = (category: PlayCategory) => {
    setActiveCategory(category);
    if (activeCategoryLockRef.current !== null) {
      window.clearTimeout(activeCategoryLockRef.current);
    }
    activeCategoryLockRef.current = window.setTimeout(() => {
      activeCategoryLockRef.current = null;
    }, 900);
    document
      .getElementById(`cat-${category}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="play-index">
      <button
        type="button"
        className={`play-index-fab ${railCollapsed ? "" : "is-open"}`}
        onClick={() => setRailChoice(!railCollapsed)}
        aria-label={railCollapsed ? "Show category index" : "Hide category index"}
        aria-expanded={!railCollapsed}
      >
        <RailToggleArt mode={railCollapsed ? "index" : "close"} />
      </button>

      <div
        className={`play-dashboard-shell ${
          railCollapsed ? "is-rail-collapsed" : ""
        }`}
      >
        <aside
          className={`play-category-rail ${railChoice === null ? "is-default" : ""}`}
          aria-label="Play category index"
          aria-hidden={railCollapsed}
        >
          <div className="play-category-rail-list">
            {groups.map((group) => (
              <button
                key={group.category}
                type="button"
                className={`play-category-rail-pill ${
                  activeCategory === group.category ? "is-active" : ""
                }`}
                onClick={() => scrollToCategory(group.category)}
              >
                <span>{CATEGORY_LABEL[group.category]}</span>
                <span>{group.items.length}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="play-dashboard-main">
          <header className="play-index-hero">
            <h1 className="play-index-title">
              Crafts
            </h1>
            <Link href="/artist" className="play-index-link">
              Art page →
            </Link>
            <HeaderPreview items={previews} />
          </header>

          <div className="play-artifact-stage">
            <div
              ref={gridRef}
              className="play-artifact-grid"
              style={{ "--play-grid-cols": columnCount } as CSSProperties}
            >
              {playColumns.map((column, columnIndex) => (
                <div key={columnIndex} className="play-artifact-col">
                  {column.map(({ item, category, categoryStart, rowIndex }) => (
                    <PlayArtifactTile
                      key={item.slug}
                      item={item}
                      columnIndex={columnIndex}
                      columnCount={columnCount}
                      rowIndex={rowIndex}
                      isRailOpen={!railCollapsed}
                      anchorId={categoryStart ? `cat-${category}` : undefined}
                      revealDelay={revealedDelays[item.slug]}
                      isRevealing={Boolean(revealingSlugs[item.slug])}
                      onOpen={() => setActiveItem(item)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="case-footer">
        <Link href="/#home" className="case-footer-home">
          ← Back home
        </Link>
        <Link href="/work" className="case-footer-email">
          → All work
        </Link>
      </footer>

      {activeItem && (
        <PlayPreviewOverlay
          item={activeItem}
          cursor={cursor}
          cursorVisible={cursorVisible}
          cursorPressed={cursorPressed}
          onClose={() => setActiveItem(null)}
          onMouseMove={(point) => setCursor(point)}
          onCursorVisible={setCursorVisible}
          onCursorPressed={setCursorPressed}
        />
      )}
    </main>
  );
}

function PlayArtifactTile({
  item,
  columnIndex,
  columnCount,
  rowIndex,
  isRailOpen,
  anchorId,
  revealDelay,
  isRevealing,
  onOpen,
}: {
  item: PlayItem;
  columnIndex: number;
  columnCount: number;
  rowIndex: number;
  isRailOpen: boolean;
  anchorId?: string;
  revealDelay?: number;
  isRevealing?: boolean;
  onOpen: () => void;
}) {
  const aspect = getAspectNumber(item);
  const entryX = isRailOpen
    ? 0
    : columnCount === 1
      ? 0
      : columnCount === 2
        ? columnIndex === 0
          ? -350
          : 350
        : columnIndex === 0
          ? -350
          : columnIndex === 1
            ? 0
            : 350;
  const entryY = isRailOpen ? 120 + rowIndex * 28 : 300 + rowIndex * 100;
  const entryScale = isRailOpen ? 1.08 : 1.5;
  const entryDuration = isRailOpen
    ? 760 + ((columnIndex + rowIndex) % 3) * 90
    : 1200 + ((columnIndex + rowIndex) % 4) * 120;

  return (
    <button
      id={anchorId}
      type="button"
      className={`play-tile-link play-tile-artifact ${
        revealDelay !== undefined ? "is-revealed" : ""
      } ${isRevealing ? "is-revealing" : ""
      }`}
      data-slug={item.slug}
      aria-label={`Preview ${item.name ?? "play artifact"}`}
      style={
        {
          "--entry-x": `${entryX}px`,
          "--entry-y": `${entryY}px`,
          "--entry-scale": entryScale,
          "--entry-delay": `${columnIndex * 32 + rowIndex * 16}ms`,
          "--entry-duration": `${entryDuration}ms`,
          "--reveal-delay": `${revealDelay ?? 0}ms`,
          "--play-card-aspect": aspect,
        } as CSSProperties
      }
      onClick={onOpen}
    >
      <div className="play-tile-frame">
        <PlayTileVisual item={item} mode="tile" />
      </div>
    </button>
  );
}

function RailToggleArt({ mode }: { mode: "index" | "close" }) {
  return (
    <span className="play-rail-toggle-art" data-mode={mode} aria-hidden>
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

function getAspectNumber(item: PlayItem) {
  if (item.kind === "spline") return 16 / 10;
  if ((item.kind === "video" || item.kind === "embed") && !item.aspectRatio) {
    return 16 / 9;
  }

  const [width, height] = (item.aspectRatio ?? "1/1")
    .split("/")
    .map((value) => Number(value.trim()));
  if (!width || !height) return 1;
  return width / height;
}

function packItemsIntoColumns(items: FlatPlayItem[], columnCount: number) {
  const columns: PackedColumnItem[][] = Array.from(
    { length: columnCount },
    () => []
  );
  const heights = Array.from({ length: columnCount }, () => 0);

  for (const item of items) {
    const shortestColumn = heights.reduce(
      (shortest, height, index) => (height < heights[shortest] ? index : shortest),
      0
    );
    const rowIndex = columns[shortestColumn].length;
    columns[shortestColumn].push({
      ...item,
      columnIndex: shortestColumn,
      rowIndex,
    });
    heights[shortestColumn] += 1 / getAspectNumber(item.item);
  }

  return columns;
}

function PlayPreviewOverlay({
  item,
  cursor,
  cursorVisible,
  cursorPressed,
  onClose,
  onMouseMove,
  onCursorVisible,
  onCursorPressed,
}: {
  item: PlayItem;
  cursor: CursorPoint;
  cursorVisible: boolean;
  cursorPressed: boolean;
  onClose: () => void;
  onMouseMove: (point: CursorPoint) => void;
  onCursorVisible: (visible: boolean) => void;
  onCursorPressed: (pressed: boolean) => void;
}) {
  const chips =
    item.chips && item.chips.length > 0
      ? item.chips
      : [CATEGORY_LABEL[item.category]];

  return (
    <div
      className="play-preview-overlay is-open"
      role="dialog"
      aria-modal="true"
      aria-label={item.name ?? "Play preview"}
      onMouseMove={(event) => onMouseMove({ x: event.clientX, y: event.clientY })}
      onMouseEnter={() => onCursorVisible(true)}
      onMouseLeave={() => onCursorVisible(false)}
      onMouseDown={() => onCursorPressed(true)}
      onMouseUp={() => onCursorPressed(false)}
    >
      <button
        type="button"
        className="play-preview-backdrop"
        aria-label="Close preview"
        onClick={onClose}
      />
      <div
        className="play-preview-cursor"
        data-visible={cursorVisible}
        data-pressed={cursorPressed}
        style={
          {
            "--cursor-x": `${cursor.x}px`,
            "--cursor-y": `${cursor.y}px`,
          } as CSSProperties
        }
        aria-hidden
      >
        <span>
          <span />
          <span />
        </span>
      </div>

      <article className="play-preview-card">
        <button
          type="button"
          className="play-preview-mobile-close"
          onClick={onClose}
          aria-label="Close preview"
        >
          ×
        </button>
        <div className="play-preview-media">
          <PlayTileVisual item={item} mode="preview" />
        </div>
        <div className="play-preview-meta">
          <div>
            <div className="play-preview-title">{item.name ?? "Untitled"}</div>
            <div className="play-preview-sub">
              {CATEGORY_LABEL[item.category]}
              {item.year ? ` · ${item.year}` : ""}
            </div>
            <div className="play-preview-chips" aria-label="Tags">
              {chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
          </div>
          <div className="play-preview-actions">
            {item.project && (
              <Link href={item.project.href} className="play-preview-action">
                {item.project.name} project ↗
              </Link>
            )}
            {item.hasDetail && (
              <Link href={`/craft/${item.slug}`} className="play-preview-action">
                {item.splineScene ? "Open interactive" : "Open page"} ↗
              </Link>
            )}
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                className="play-preview-action"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open source ↗
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

function PlayTileVisual({
  item,
  mode,
}: {
  item: PlayItem;
  mode: "tile" | "preview";
}) {
  const imageSrc = item.src ?? item.thumbnail;
  const videoSrc =
    mode === "preview" && item.previewVideoSrc
      ? item.previewVideoSrc
      : item.videoSrc;
  const embedUrl =
    mode === "preview" && item.previewEmbedUrl
      ? item.previewEmbedUrl
      : item.embedUrl;

  if (mode === "preview" && embedUrl) {
    return (
      <iframe
        src={embedUrl}
        className="play-tile-visual play-tile-iframe"
        style={
          {
            "--preview-aspect": item.previewAspectRatio ?? item.aspectRatio ?? "16/9",
          } as CSSProperties
        }
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  if ((item.kind === "image" || item.kind === "gif") && imageSrc) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={imageSrc}
        alt={item.name ?? ""}
        className="play-tile-visual"
        loading={mode === "tile" ? "lazy" : "eager"}
      />
    );
  }

  if (item.kind === "video" && videoSrc) {
    const isHighlight = item.videoSrc?.startsWith("/play/highlights/");

    return (
      <video
        src={videoSrc}
        poster={item.thumbnail}
        className="play-tile-visual"
        muted={!(mode === "preview" && item.sound)}
        autoPlay={mode === "preview" || isHighlight}
        loop
        playsInline
        controls={mode === "preview"}
        preload={mode === "preview" ? "auto" : "metadata"}
      />
    );
  }

  if (item.kind === "embed" && embedUrl) {
    return (
      <iframe
        src={embedUrl}
        className="play-tile-visual play-tile-iframe"
        style={
          {
            "--preview-aspect": item.previewAspectRatio ?? item.aspectRatio ?? "16/9",
          } as CSSProperties
        }
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  if (imageSrc) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={imageSrc}
        alt={item.name ?? ""}
        className="play-tile-visual"
        loading={mode === "tile" ? "lazy" : "eager"}
      />
    );
  }

  return (
    <div className="play-tile-placeholder" aria-hidden>
      <span>{(item.name ?? "•").charAt(0)}</span>
    </div>
  );
}
