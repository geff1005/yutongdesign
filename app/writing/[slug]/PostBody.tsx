"use client";

import { useState, type ReactNode } from "react";
import { CaseJump } from "@/app/work/[slug]/CaseJump";
import { CodeBox } from "@/app/work/CodeBox";

// Word lengths. The blurred lines hold no text of the post, so there is nothing to read in the source.
const WORDS = [3, 6, 2, 8, 4, 5, 9, 2, 3, 7, 4, 10, 3, 5, 6, 2, 4, 8, 3, 6, 5, 2, 9, 4, 7, 3];
const line = (start: number, count: number) =>
  Array.from({ length: count }, (_, i) => "n".repeat(WORDS[(start + i * 5) % WORDS.length])).join(" ");

type Rest = { html: string; sections: { id: string; label: string }[] };

// The first paragraph is for everyone. The rest only leaves the server after the right code.
export function PostBody({ slug, children }: { slug: string; children: ReactNode }) {
  const [rest, setRest] = useState<Rest>();

  const open = async () => {
    const answer = await fetch(`/locked/${slug}`);
    if (!answer.ok) return;
    const html = await answer.text();
    const titles = new DOMParser().parseFromString(html, "text/html").querySelectorAll("h2[id]");
    const first = document.getElementById("opening")?.textContent ?? "";
    setRest({
      html,
      sections: [
        { id: "opening", label: first },
        ...Array.from(titles, (title) => ({ id: title.id, label: title.textContent ?? "" })),
      ],
    });
  };

  return (
    <>
      {rest && <CaseJump sections={rest.sections} />}
      <article>
        {children}
        {rest ? (
          <div className="post-rest" dangerouslySetInnerHTML={{ __html: rest.html }} />
        ) : (
          <div className="post-locked">
            <div className="post-blur" aria-hidden="true">
              <p>{line(0, 62)}</p>
              <p>{line(7, 48)}</p>
              <h2>{line(2, 3)}</h2>
              <p>{line(3, 70)}</p>
              <p>{line(11, 54)}</p>
              <p>{line(5, 66)}</p>
            </div>
            <CodeBox slug={slug} ask="This post is in progress. Enter the four digit code to read on." onOpen={open} />
          </div>
        )}
      </article>
    </>
  );
}
