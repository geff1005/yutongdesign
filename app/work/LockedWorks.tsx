"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import type { LockedWork } from "@/lib/locked";
import { CaseWindow } from "./CaseWindow";

const ASK = "Enter the four digit code.";
const FAILED = "This did not open. Try again in a moment.";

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
  const [code, setCode] = useState("");
  const [note, setNote] = useState("");
  const [wrong, setWrong] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // A device that gave the code before goes straight in.
    fetch(`/locked/${slug}`).then(
      (answer) => (answer.ok ? setOpen(true) : setNote(ASK)),
      () => setNote(FAILED)
    );
  }, [slug]);
  useEffect(() => {
    if (note === ASK) input.current?.focus();
  }, [note]);

  const type = async (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    setCode(digits);
    setWrong(false);
    if (digits.length < 4) return;
    try {
      const body = new FormData();
      body.set("code", digits);
      const answer = await fetch(`/locked/${slug}`, { method: "POST", body, redirect: "manual" });
      // The right code answers with a redirect to the work.
      if (answer.type === "opaqueredirect") return setOpen(true);
      const page = new DOMParser().parseFromString(await answer.text(), "text/html");
      setNote(page.querySelector("[role=status]")?.textContent ?? FAILED);
    } catch {
      setNote(FAILED);
    }
    setWrong(true);
    setCode("");
  };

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
        {note && !open && (
          <div className="frost-arch">
            <p role="status">{note}</p>
            <div className={`code-digits ${wrong ? "is-wrong" : ""}`}>
              <input
                ref={input}
                type="password"
                inputMode="numeric"
                autoComplete="off"
                aria-label="Four digit code"
                value={code}
                onChange={(event) => type(event.target.value)}
              />
              {[0, 1, 2, 3].map((place) => (
                <i key={place} className={`${place < code.length ? "is-filled" : ""} ${place === code.length ? "is-next" : ""}`} />
              ))}
            </div>
          </div>
        )}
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
