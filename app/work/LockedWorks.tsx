"use client";

import { useRef, useState } from "react";
import { LOCKED } from "@/lib/locked";

const ASK = "Enter the four digit code to look inside.";

const Lock = () => (
  <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden>
    <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <rect x="3" y="7" width="10" height="7" rx="2" fill="currentColor" />
  </svg>
);

// The cards of unfinished works. The server checks the code: see app/locked/[slug]/route.ts.
export function LockedWorks() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [slug, setSlug] = useState("");
  const [code, setCode] = useState("");
  const [note, setNote] = useState(ASK);
  const [wrong, setWrong] = useState(false);

  const ask = async (work: string) => {
    // A device that gave the code before goes straight in.
    const known = await fetch(`/locked/${work}`).then((answer) => answer.ok, () => false);
    if (known) return window.location.assign(`/locked/${work}`);
    setSlug(work);
    setCode("");
    setNote(ASK);
    setWrong(false);
    dialog.current?.showModal();
  };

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
      if (answer.type === "opaqueredirect") return window.location.assign(`/locked/${slug}`);
      const page = new DOMParser().parseFromString(await answer.text(), "text/html");
      setNote(page.querySelector("[role=status]")?.textContent ?? "This did not open. Try again in a moment.");
    } catch {
      setNote("This did not open. Try again in a moment.");
    }
    setWrong(true);
    setCode("");
  };

  return (
    <>
      {LOCKED.map((work) => (
        <a
          key={work.slug}
          href={`/locked/${work.slug}`}
          className="work-tile work-tile-locked"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            ask(work.slug);
          }}
        >
          <div className="work-tile-media">
            <img src={`/work/locked/${work.slug}.jpg`} alt="" width={960} height={720} />
            <span>
              <Lock />
            </span>
          </div>
          <h2>
            {work.title} <span>{work.year}</span>
          </h2>
          <p>{work.line}</p>
        </a>
      ))}
      <dialog
        ref={dialog}
        className="code-box"
        aria-labelledby="code-box-title"
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div>
          <h2 id="code-box-title">In progress</h2>
          <p role="status">{note}</p>
          <div className={`code-box-digits ${wrong ? "is-wrong" : ""}`}>
            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              aria-label="Four digit code"
              autoFocus
              value={code}
              onChange={(event) => type(event.target.value)}
            />
            {[0, 1, 2, 3].map((place) => (
              <i key={place} className={`${place < code.length ? "is-filled" : ""} ${place === code.length ? "is-next" : ""}`} />
            ))}
          </div>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
