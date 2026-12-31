import type { Metadata } from "next";
import Link from "next/link";
import { BlogCards } from "@/components/BlogCards";
import { SITE } from "@/lib/site";
import { UPDATES, WRITING } from "@/lib/writing";
import "./writing.css";

export const metadata: Metadata = {
  title: "Writing · Julian Yutong Zhu",
  description: "Essays and published papers by Julian Yutong Zhu on design, nature and AI.",
};

export default function WritingPage() {
  return (
    <main className="writing">
      <h1 className="writing-title">Writing</h1>
      <h2 className="updates-title">Papers</h2>
      <ul className="writing-list">
        {WRITING.map((item) => (
          <li key={item.href}>
            <span className="writing-meta">{item.year}</span>
            <div>
              <h3>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              </h3>
              <p>{item.authors}</p>
              <p className="writing-meta">{item.venue}</p>
            </div>
          </li>
        ))}
      </ul>
      <h2 className="updates-title">Blog</h2>
      <BlogCards />
      <h2 className="updates-title">Updates</h2>
      <ul className="writing-list updates-list">
        {UPDATES.map((item) => (
          <li key={item.text}>
            <span className="writing-meta">{item.date}</span>
            <p>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.text}
                </a>
              ) : (
                item.text
              )}
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {item.src && <img src={item.src} alt={item.alt} width={640} height={640} loading="lazy" />}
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
