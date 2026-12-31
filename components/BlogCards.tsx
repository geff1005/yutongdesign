import Image from "next/image";
import Link from "next/link";
import { BLOG } from "@/lib/blog";
import "./blog-cards.css";

// One card per post, on Writing and About. Each cover is a small
// line drawing of what the post is about.
export function BlogCards() {
  return (
    <ul className="blog-cards">
      {BLOG.map((post) => (
        <li key={post.slug}>
          <Link href={`/writing/${post.slug}`}>
            <div className="blog-card-cover">
              <Image src={post.cover} alt="" fill sizes="(max-width: 700px) 50vw, 240px" />
            </div>
            <h3>{post.title}</h3>
            <p>{post.date}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
