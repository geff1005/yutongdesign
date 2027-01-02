import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG, findPost } from "@/lib/blog";
import { PostBody } from "./PostBody";
import "./post.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} · Julian Yutong Zhu`,
    description: post.summary,
    openGraph: { type: "article", title: post.title, description: post.summary },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();
  const next = BLOG[(BLOG.indexOf(post) + 1) % BLOG.length];

  return (
    <main className="post">
      <header>
        <p>{post.date}</p>
        <h1>{post.title}</h1>
        <p className="post-summary">{post.summary}</p>
      </header>
      <PostBody slug={post.slug}>
        <h2 id="opening">{post.opening.h}</h2>
        <p>
          {post.opening.p.map((part) =>
            typeof part === "string" ? (
              part
            ) : (
              <Link key={part.href} href={part.href}>
                {part.text}
              </Link>
            ),
          )}
        </p>
      </PostBody>
      <footer className="case-footer">
        <Link href="/writing" className="case-footer-home">
          ← All writing
        </Link>
        <Link href={`/writing/${next.slug}`} className="case-footer-email">
          {next.title} →
        </Link>
      </footer>
    </main>
  );
}
