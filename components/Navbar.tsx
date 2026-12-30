"use client";

import Link from "next/link";
import Image from "next/image";
import { useSelectedLayoutSegments } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Inline backdrop-filter — Lightning CSS (Tailwind 4 / Next 16 build
 * pipeline) was stripping `backdrop-filter` from globals.css at compile
 * time, leaving the pill nav opaque-white instead of glassy. Setting it
 * via the React style prop bypasses the optimizer.
 */
const GLASS_STYLE: React.CSSProperties = {
  backdropFilter: "blur(24px) saturate(190%)",
  WebkitBackdropFilter: "blur(24px) saturate(190%)",
};

type NavLink = { label: string; href: string; external?: boolean };
const LINKS: NavLink[] = [
  { label: "Project", href: "/work" },
  { label: "Crafts", href: "/craft" },
  { label: "Writing", href: "/writing" },
  { label: "Resume", href: "/resume.pdf", external: true },
];

// On artist.julianz.space and research.julianz.space, the arrow still leads to the main site.
function useHomeHref() {
  return useSyncExternalStore(
    () => () => {},
    () =>
      /^(artist|research|researcher)\./.test(window.location.hostname)
        ? "https://julianz.space/#home"
        : "/#home",
    () => "/#home"
  );
}

function BackArrow({ href }: { href: string }) {
  return (
    <Link className="nav-back" href={href} aria-label="Back to home" style={GLASS_STYLE}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path
          d="M16 10H4m5-5-5 5 5 5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}

export function Navbar() {
  // The route, not the browser URL: a subdomain shows /artist at "/".
  const pathname = "/" + useSelectedLayoutSegments().join("/");
  const homeHref = useHomeHref();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const glassRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncActive = () => {
      if (pathname.startsWith("/craft")) {
        setActive("Crafts");
      } else if (pathname.startsWith("/work")) {
        setActive("Project");
      } else if (pathname.startsWith("/writing")) {
        setActive("Writing");
      } else if (pathname !== "/") {
        setActive("");
      } else if (window.location.hash === "#play" || window.location.hash === "#explorations") {
        setActive("Crafts");
      } else if (window.location.hash === "#work") {
        setActive("Project");
      } else {
        setActive("");
      }
    };

    syncActive();
    window.addEventListener("hashchange", syncActive);
    return () => window.removeEventListener("hashchange", syncActive);
  }, [pathname]);

  // Slide the glass to the active item. Offsets are measured inside the bar,
  // so page scroll and route changes cannot throw the glass off course.
  useEffect(() => {
    const nav = navRef.current;
    const glass = glassRef.current;
    if (!nav || !glass) return;
    const place = () => {
      const link = nav.querySelector<HTMLElement>(".nav-link.active");
      glass.style.opacity = link ? "1" : "0";
      if (!link) return;
      glass.style.width = `${link.offsetWidth}px`;
      glass.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [active]);

  // Lock body scroll when mobile menu is open + close on Escape
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Desktop pill nav — visible >= 768px */}
      <div className="nav-wrap nav-wrap-desktop">
        {pathname !== "/" && <BackArrow href={homeHref} />}
        <nav
          ref={navRef}
          className={"nav-pill" + (scrolled ? " scrolled" : "")}
          style={GLASS_STYLE}
        >
          <span ref={glassRef} className="nav-glass" aria-hidden />
          <Link className="nav-logo" href="/about" aria-label="About Julian Zhu">
            <span className="nav-logo-ghost nav-logo-ghost-a" aria-hidden>
              <Image
                src="/avatar/julian-yutong-zhu-about.webp"
                alt=""
                width={72}
                height={72}
              />
            </span>
            <span className="nav-logo-ghost nav-logo-ghost-b" aria-hidden>
              <Image
                src="/avatar/julian-yutong-zhu-web.webp"
                alt=""
                width={72}
                height={72}
              />
            </span>
            <span className="nav-logo-inner">
              <Image
                src="/avatar/julian-yutong-zhu-nav.webp"
                alt=""
                width={72}
                height={72}
                className="nav-avatar"
                priority
              />
            </span>
          </Link>
          <span className="nav-divider" />
          {LINKS.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
              >
                {l.label}
                <span aria-hidden> ↗</span>
              </a>
            ) : (
              <Link
                key={l.label}
                href={l.href}
                className={"nav-link" + (active === l.label ? " active" : "")}
                aria-current={active === l.label ? "page" : undefined}
                onClick={() => setActive(l.label)}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>
      </div>

      {/* Mobile bar — visible < 768px */}
      <div
        className={
          "nav-wrap nav-wrap-mobile" +
          (scrolled ? " nav-wrap-mobile-scrolled" : "")
        }
      >
        {pathname !== "/" && <BackArrow href={homeHref} />}
        <Link className="nav-logo nav-logo-mobile" href="/about" aria-label="About Julian Zhu">
          <span className="nav-logo-inner">
            <Image
              src="/avatar/julian-yutong-zhu-nav.webp"
              alt=""
              width={88}
              height={88}
              className="nav-avatar"
              priority
            />
          </span>
        </Link>
        <button
          className="nav-hamburger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav-overlay"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={"nav-hamburger-icon" + (open ? " open" : "")}>
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* Mobile fullscreen overlay */}
      <div
        id="mobile-nav-overlay"
        className={"nav-overlay" + (open ? " open" : "")}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        onClick={(e) => {
          // Click on backdrop closes; clicks on nav-overlay-inner bubble up if they're not links
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <div className="nav-overlay-inner">
          <nav className="nav-overlay-list">
            {LINKS.map((l) =>
              l.external ? (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-overlay-link"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                  <span aria-hidden> ↗</span>
                </a>
              ) : (
                <Link
                  key={l.label}
                  href={l.href}
                  className="nav-overlay-link"
                  onClick={() => {
                    setActive(l.label);
                    setOpen(false);
                  }}
                >
                  {l.label}
                </Link>
              )
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
