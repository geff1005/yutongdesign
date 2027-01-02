"use client";

import { useEffect, useState, type SyntheticEvent } from "react";
import type { LockedWork } from "@/lib/locked";
import { CaseWindow } from "./CaseWindow";
import { CodeBox } from "./CodeBox";

// The window already has its own way back, so the menu and footers of the page stay out of it.
const settle = (event: SyntheticEvent<HTMLIFrameElement>) => {
  const page = event.currentTarget.contentDocument;
  if (!page) return;
  const style = page.createElement("style");
  style.textContent = ".nav-wrap,.case-footer,.site-footer{display:none!important}";
  page.head.append(style);
  page.querySelectorAll<HTMLAnchorElement>("a[href]:not([target]):not([href^='#'])").forEach((link) => (link.target = "_top"));
  page.addEventListener("keydown", (key) => key.key === "Escape" && window.history.back());
};

// An unfinished work behind frosted glass. The page only leaves the server after the right code.
export function Frosted({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  const [clear, setClear] = useState(false);

  return (
    <div className="locked-frame">
      {open && (
        <iframe
          src={`/locked/${slug}`}
          title="Work in progress"
          onLoad={(event) => {
            settle(event);
            setClear(true);
          }}
        />
      )}
      <div
        className={`frost ${clear ? "is-clear" : ""}`}
        style={{ backgroundImage: `url(/work/locked/${slug}-page.jpg)` }}
        inert={clear}
      >
        {!open && <CodeBox slug={slug} ask="Enter the four digit code." focus onOpen={() => setOpen(true)} />}
      </div>
    </div>
  );
}

// The cards of unfinished works, after the others in the same list. The server checks the code:
// see app/locked/[slug]/route.ts.
export function LockedWorks({ works }: { works: LockedWork[] }) {
  const [shown, setShown] = useState("");

  // Like any project, the work opens in a window over the list, and the browser's back button closes it.
  const show = (work: string) => {
    window.history.pushState(null, "", window.location.href);
    setShown(work);
  };
  useEffect(() => {
    const back = () => setShown("");
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);

  const opened = works.find((work) => work.slug === shown);

  return (
    <>
      {works.map((work) => (
        <a
          key={work.slug}
          href={`/locked/${work.slug}`}
          className="work-tile work-tile-locked"
          data-slug={work.slug}
          style={{ viewTransitionName: `work-${work.slug}` }}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            show(work.slug);
          }}
        >
          <div className="work-tile-media">
            <div>
              <img src={`/work/locked/${work.slug}.jpg`} alt="" width={960} height={720} />
            </div>
          </div>
          <h2>
            {work.title} <span>{work.year}</span>
          </h2>
          <p>{work.line}</p>
        </a>
      ))}
      {opened && (
        <CaseWindow slug={shown} title={opened.title}>
          <Frosted key={shown} slug={shown} />
        </CaseWindow>
      )}
    </>
  );
}
