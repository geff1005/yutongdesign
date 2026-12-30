"use client";

import { useEffect, useRef, useState } from "react";
import { mountAgentOrb } from "@/lib/agent-orb";

/** The round button at the bottom right of Projects and Crafts. */
export function AgentButton({ open, label, onClick }: { open: boolean; label: string; onClick: () => void }) {
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const orb = useRef<ReturnType<typeof mountAgentOrb>>(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    orb.current = mountAgentOrb(canvas.current!, false);
    if (!orb.current) setFlat(true);
    return () => orb.current?.destroy();
  }, []);
  useEffect(() => orb.current?.setOpen(open), [open]);

  return (
    <button
      type="button"
      className={`play-index-fab ${open ? "is-open" : ""} ${flat ? "is-flat" : ""}`}
      onClick={onClick}
      aria-label={label}
      aria-expanded={open}
    >
      <canvas ref={canvas} aria-hidden />
      {flat && (
        <span className="play-rail-toggle-art" data-mode={open ? "close" : "index"} aria-hidden>
          <span />
          <span />
          <span />
          <span />
        </span>
      )}
    </button>
  );
}
