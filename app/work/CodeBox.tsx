"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import "./code-box.css";

const FAILED = "This did not open. Try again in a moment.";

// Asks for the four digit code. The server checks it: see app/locked/[slug]/route.ts.
type Props = { slug: string; ask: string; focus?: boolean; onOpen: () => void };

export function CodeBox({ slug, ask, focus = false, onOpen }: Props) {
  const [code, setCode] = useState("");
  const [note, setNote] = useState("");
  const [wrong, setWrong] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const opened = useEffectEvent(onOpen);

  useEffect(() => {
    // A device that gave the code before goes straight in.
    fetch(`/locked/${slug}`).then(
      (answer) => (answer.ok ? opened() : setNote(ask)),
      () => setNote(FAILED)
    );
  }, [slug, ask]);
  useEffect(() => {
    if (focus && note === ask) input.current?.focus();
  }, [focus, note, ask]);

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
      if (answer.type === "opaqueredirect") return onOpen();
      const page = new DOMParser().parseFromString(await answer.text(), "text/html");
      setNote(page.querySelector("[role=status]")?.textContent ?? FAILED);
    } catch {
      setNote(FAILED);
    }
    setWrong(true);
    setCode("");
  };

  if (!note) return null;
  return (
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
  );
}
