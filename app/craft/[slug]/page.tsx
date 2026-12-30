import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Spline from "@splinetool/react-spline/next";
import { PLAY_ITEMS, findPlayItem } from "@/lib/play";

export async function generateStaticParams() {
  return PLAY_ITEMS.filter((p) => p.hasDetail).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = findPlayItem(slug);
  if (!item) return {};
  return {
    title: `${item.name} · Crafts · Julian Zhu`,
    description: item.description,
  };
}

export default async function PlayDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findPlayItem(slug);
  if (!item || !item.hasDetail) notFound();

  return (
    <main className="play-detail">
      <header className="play-detail-hero">
        <div className="eyebrow">Crafts{item.year ? ` · ${item.year}` : ""}</div>
        <h1 className="play-detail-title">{item.name}</h1>
        {item.chips && item.chips.length > 0 && (
          <div className="play-tile-chips play-detail-chips">
            {item.chips.map((c) => (
              <span key={c} className="play-tile-chip">
                {c}
              </span>
            ))}
            {item.project && (
              <Link href={item.project.href} className="play-tile-chip">
                {item.project.name} ↗
              </Link>
            )}
          </div>
        )}
        {item.description && (
          <p className="play-detail-desc">{item.description}</p>
        )}
      </header>

      {item.gallery && (
        <section className="play-detail-gallery">
          {item.gallery.cover ? (
            <Image {...item.gallery.cover} alt={item.gallery.cover.alt} sizes="(max-width: 700px) 100vw, 900px" priority />
          ) : item.previewEmbedUrl ? (
            <iframe src={item.previewEmbedUrl.replace("&autoplay=1", "")} title={item.name} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
          ) : (
            <video src={item.previewVideoSrc} poster={item.thumbnail} controls={item.sound} autoPlay={!item.sound} muted={!item.sound} loop={!item.sound} playsInline />
          )}
          <div>
            {item.gallery.rest.map(({ wide, half, poster, ...image }) => {
              const style = wide ? { gridColumn: "1 / -1" } : half ? { gridColumn: "span 2" } : undefined;
              return image.src.endsWith(".mp4") ? (
                <video key={image.src} src={image.src} width={image.width} height={image.height} poster={poster} aria-label={image.alt} style={style} controls={item.sound} preload={item.sound ? "none" : undefined} autoPlay={!item.sound} muted={!item.sound} loop playsInline />
              ) : (
                <Image key={image.src} {...image} alt={image.alt} style={style} sizes={wide ? "(max-width: 1240px) 100vw, 1220px" : half ? "(max-width: 1240px) 100vw, 610px" : "(max-width: 700px) 50vw, 300px"} />
              );
            })}
          </div>
        </section>
      )}

      {item.splineScene && (
        <section className="play-detail-spline">
          <div className="play-detail-spline-wrap">
            <Spline
              scene={item.splineScene}
              className="case-spline-react"
            />
          </div>
          <div className="case-spline-caption">
            Drag to orbit · scroll to zoom · interact to play.
          </div>
        </section>
      )}

      <footer className="case-footer">
        <Link href="/craft" className="case-footer-home">
          ← All crafts
        </Link>
        <Link href="/#home" className="case-footer-email">
          → Home
        </Link>
      </footer>
    </main>
  );
}
