import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseJump } from "@/app/work/[slug]/CaseJump";
import { BLOG, findPost } from "@/lib/blog";
import "./post.css";

const toId = (heading: string) => heading.toLowerCase().replaceAll(" ", "-");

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
      <CaseJump
        sections={[
          ...post.blocks.flatMap((block) => ("h" in block ? [{ id: toId(block.h), label: block.h }] : [])),
          { id: "references", label: "References" },
        ]}
      />
      <article>
        {post.blocks.map((block, index) =>
          "h" in block ? (
            <h2 key={index} id={toId(block.h)}>
              {block.h}
            </h2>
          ) : "image" in block ? (
            <figure key={index}>
              <Image
                src={block.image.src}
                alt={block.image.alt}
                width={block.image.width}
                height={block.image.height}
                sizes="(max-width: 710px) 100vw, 680px"
              />
              <figcaption>{block.image.caption}</figcaption>
            </figure>
          ) : (
            <p key={index}>
              {block.p.map((part) =>
                typeof part === "string" ? (
                  part
                ) : part.href.startsWith("/") ? (
                  <Link key={part.href} href={part.href}>
                    {part.text}
                  </Link>
                ) : (
                  <a key={part.href} href={part.href} target="_blank" rel="noopener noreferrer">
                    {part.text}
                  </a>
                ),
              )}
            </p>
          ),
        )}
        <h2 id="references">References</h2>
        <ul className="post-references">
          {post.references.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </article>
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
