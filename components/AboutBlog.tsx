import { BlogCards } from "./BlogCards";
import "./about-blog.css";

// The ideas that run through the work, each leading to its essay on Writing.
export function AboutBlog() {
  return (
    <section className="about-blog" aria-labelledby="about-blog-title">
      <h2 id="about-blog-title">Blog</h2>
      <BlogCards />
    </section>
  );
}
