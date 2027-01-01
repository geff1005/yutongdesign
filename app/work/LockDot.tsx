"use client";

import { useEffect, useState } from "react";
import "./lock-dot.css";

// Only on a device that gave the code: one tap moves the project behind the lock, or back to the list.
export function LockDot({ slug, hidden = false }: { slug: string; hidden?: boolean }) {
  const [known, setKnown] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/locked/list")
      .then((answer) => answer.json())
      .then((answer) => setKnown(answer.known))
      .catch(() => {});
  }, []);

  const move = async () => {
    setBusy(true);
    const answer = await fetch("/locked/list", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug, hidden: !hidden }),
    }).catch(() => null);
    // The list opens where the project now is.
    if (answer?.ok) (window.top ?? window).location.assign(`/work?moved=${slug}`);
    else setBusy(false);
  };

  if (!known) return null;
  return (
    <button
      type="button"
      className="lock-dot"
      aria-label={hidden ? "Move back to projects" : "Move to works in progress"}
      aria-pressed={hidden !== busy}
      disabled={busy}
      onClick={move}
    />
  );
}
