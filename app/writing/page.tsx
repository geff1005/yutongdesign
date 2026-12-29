import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { WRITING } from "@/lib/writing";
import "./writing.css";

export const metadata: Metadata = {
  title: "Writing · Julian Yutong Zhu",
  description: "Published papers by Julian Yutong Zhu on design and AI.",
};

export default function WritingPage() {
  return (
    <main className="writing">
      <h1 className="writing-title">Writing</h1>
      <ul className="writing-list">
        {WRITING.map((item) => (
          <li key={item.href}>
            <span className="writing-meta">{item.year}</span>
            <div>
              <h2>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              </h2>
              <p>{item.authors}</p>
              <p className="writing-meta">{item.venue}</p>
            </div>
          </li>
        ))}
      </ul>
      <footer className="case-footer">
        <Link href="/work" className="case-footer-home">
          ← All projects
        </Link>
        <a href={SITE.socials.email} className="case-footer-email">
          {SITE.email}
        </a>
      </footer>
    </main>
  );
}
