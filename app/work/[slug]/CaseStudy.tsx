import { COURSES, THEMES } from "@/lib/tags";
import { Fragment } from "react";
import Link from "next/link";
import Spline from "@splinetool/react-spline/next";
import { ModelViewer } from "@/components/ModelViewer";
import { hiddenWorks } from "@/lib/lock";
import { PROJECTS, type Project } from "@/lib/projects";
import { CaseJump } from "./CaseJump";
import { NEON_NIKE_SECTIONS, NeonNikeShowcase } from "./showcase/NeonNike";

function vimeoEmbedUrl(url: string): string | null {
  const match = url.match(/vimeo\.com\/(\d+)/);
  if (!match) return null;
  return `https://player.vimeo.com/video/${match[1]}?title=0&byline=0&portrait=0`;
}

/** Render a markdown-lite block: paragraphs split by blank lines,
 *  consecutive `- ` lines become a bullet list. The first block is shown,
 *  the rest opens on demand. */
function ProseBlock({ text, full = false }: { text: string; full?: boolean }) {
  const blocks = text.split(/\n\s*\n/).map((block, i) => {
    const lines = block.split("\n").filter((l) => l.trim().length > 0);
    if (lines.length > 0 && lines.every((l) => l.trim().startsWith("- "))) {
      return (
        <ul key={i} className="case-list">
          {lines.map((l, j) => (
            <li key={j}>{l.replace(/^\s*-\s+/, "")}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="case-paragraph">
        {block}
      </p>
    );
  });
  // "Three commitments:" needs its list with it.
  const shown = full ? blocks.length : /:\s*(\n|$)/.test(text.split(/\n\s*\n/)[0]) ? 2 : 1;
  return (
    <>
      {blocks.slice(0, shown)}
      {blocks.length > shown && (
        <details className="case-more-text">
          <summary>Read more</summary>
          {blocks.slice(shown)}
        </details>
      )}
    </>
  );
}

function previewText(text: string, max = 104) {
  if (text.length <= max) return text;
  const trimmed = text.slice(0, max).replace(/\s+\S*$/, "");
  return `${trimmed}...`;
}

const SECTION_META: Array<{
  key: keyof NonNullable<typeof PROJECTS[number]["caseStudy"]>;
  title: string;
  emphasis: string;
}> = [
  { key: "challenge", title: "The", emphasis: "Challenge" },
  { key: "research", title: "Research &", emphasis: "Discovery" },
  { key: "strategy", title: "Design", emphasis: "Strategy" },
  { key: "implementation", title: "Implementation &", emphasis: "Pipeline" },
  { key: "results", title: "Results &", emphasis: "Impact" },
  { key: "lessons", title: "Lessons", emphasis: "Learned" },
  { key: "nextSteps", title: "What's", emphasis: "Next" },
];

// Immersive pieces whose film runs wider than the text. Everything else keeps the reading column.
const WIDE_FILM = ["wildfire-whispers", "lunacy"];

// The whole case, shared by the full page and by the window over the Projects page.
export async function CaseStudy({ project, inWindow = false }: { project: Project; inWindow?: boolean }) {
  const embed = project.videoUrl ? vimeoEmbedUrl(project.videoUrl) : null;
  const cs = project.caseStudy;
  const hidden = await hiddenWorks();
  const otherProjects = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.featured && !hidden.includes(p.slug)
  ).slice(0, 3);
  const hasDecisions = Boolean(cs?.designQuestions?.length || cs?.keyDecisions?.length);
  const sections = SECTION_META.filter(({ key }) => typeof cs?.[key] === "string" && cs[key]).flatMap(
    ({ key, title, emphasis }) => [
      { id: key as string, label: `${title} ${emphasis}` },
      ...(key === "strategy" && hasDecisions ? [{ id: "decisions", label: "Key Decisions" }] : []),
    ]
  );

  const isNeonNike = project.slug === "neon-nike";
  if (isNeonNike) sections.splice(1, 0, ...NEON_NIKE_SECTIONS);

  // Some cases close on their film instead of opening with it.
  const filmLast = cs?.filmLast;
  const film = embed ? (
    <section
      className={`case-section case-video-section${WIDE_FILM.includes(project.slug) ? " case-section-wide" : ""}`}
    >
      <div className="case-video-wrap">
        <iframe
          src={embed}
          className="case-video-frame"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={`${project.title} video`}
        />
      </div>
    </section>
  ) : null;

  const probe = cs?.modelProbe && (
    <section className="case-section case-model-section">
      <div className="case-prose">
        <h2 className="case-h2">
          Image-to-3D <em>Probe</em>
        </h2>
        <p className="case-paragraph case-paragraph-muted">
          {cs.modelProbe.caption}
        </p>
      </div>
      <figure className="case-model-figure">
        <div className="case-model-frame">
          <ModelViewer
            src={cs.modelProbe.src}
            poster={cs.modelProbe.poster}
            title={cs.modelProbe.title}
          />
        </div>
        <figcaption className="case-media-caption">
          Drag to orbit. Scroll to zoom.
        </figcaption>
      </figure>
    </section>
  );

  // Demos, films and pictures that follow The Challenge.
  const showcase = (
    <Fragment key="showcase">
      {isNeonNike && <NeonNikeShowcase />}
      {/* Live-demo Spline as hero (when present) — top-prominent */}
      {(() => {
        const liveDemo = project.splineEmbeds?.find(
          (s) => s.emphasis === "live-demo"
        );
        if (!liveDemo) return null;
        return (
          <section className="case-section case-live-demo-hero">
            <div className="case-live-demo-eyebrow eyebrow">★ Live Demo</div>
            <div className="case-spline-frame-wrap">
              {liveDemo.url.endsWith(".splinecode") ? (
                <Spline scene={liveDemo.url} className="case-spline-react" />
              ) : (
                <iframe
                  src={liveDemo.url}
                  className="case-spline-frame"
                  loading="lazy"
                  allow="autoplay; fullscreen; xr-spatial-tracking"
                  allowFullScreen
                  title={liveDemo.caption ?? `${project.title} live demo`}
                />
              )}
            </div>
            {liveDemo.caption && (
              <div className="case-spline-caption">{liveDemo.caption}</div>
            )}
          </section>
        );
      })()}

      {/* Figma prototype embeds — clickable mini-demos at top of case study */}
      {project.figmaEmbeds && project.figmaEmbeds.length > 0 && (
        <section className="case-section case-figma-hero">
          <div className="case-live-demo-eyebrow eyebrow">★ Live Prototype</div>
          <p className="case-figma-intro">
            Clickable Figma prototypes. Drive the diner flow on mobile, the kitchen flow on desktop.
          </p>
          <div className="case-figma-grid">
            {project.figmaEmbeds.map((fe, i) => (
              <figure
                key={i}
                className={
                  "case-figma-tile " +
                  (fe.viewport === "mobile"
                    ? "case-figma-tile-mobile"
                    : "case-figma-tile-desktop")
                }
              >
                <div className="case-figma-frame-wrap">
                  <iframe
                    src={fe.url}
                    className="case-figma-frame"
                    loading="lazy"
                    allowFullScreen
                    title={fe.caption ?? `${project.title} prototype ${i + 1}`}
                  />
                </div>
                {fe.caption && (
                  <figcaption className="case-figma-caption">
                    {fe.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {cs?.mosaic && (
        <section className="case-section">
          <div className="case-mosaic">
            {cs.mosaic.map((image) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img key={image.src} src={image.src} alt={image.alt} />
            ))}
          </div>
        </section>
      )}

      {!filmLast && film}

      {cs?.film && (
        <video className="case-hero-video case-film" {...cs.film} controls playsInline preload="none" />
      )}

      {!filmLast && probe}

      {/* Standalone Spline scenes (those NOT anchored to a section render here) */}
      {project.splineEmbeds && project.splineEmbeds.filter((s) => !s.section).length > 0 && (
        <section className="case-section case-spline-section">
          <div className="case-prose">
            <h2 className="case-h2">
              Live <em>scenes</em>
            </h2>
            <p className="case-paragraph case-paragraph-muted">
              In-progress 3D environments. Drag to orbit; scroll to zoom.
            </p>
          </div>
          <div className="case-spline-grid">
            {project.splineEmbeds
              .filter((s) => !s.section)
              .map((scene, i) => (
                <div key={i} className="case-spline-tile">
                  <div className="case-spline-frame-wrap">
                    <iframe
                      src={scene.url}
                      className="case-spline-frame"
                      loading="lazy"
                      allow="autoplay; fullscreen; xr-spatial-tracking"
                      allowFullScreen
                      title={scene.caption ?? `${project.title} 3D scene ${i + 1}`}
                    />
                  </div>
                  {scene.caption && (
                    <div className="case-spline-caption">{scene.caption}</div>
                  )}
                </div>
              ))}
          </div>
        </section>
      )}
    </Fragment>
  );

  return (
    <>
      {sections.length > 1 && <CaseJump sections={sections} />}
      {project.heroVideo && (
        <video className="case-hero-video" {...project.heroVideo} autoPlay muted loop playsInline />
      )}

      {/* Hero */}
      <header className={project.heroVideo ? "case-hero case-hero-text" : "case-hero"}>
        <div className="case-hero-inner">
          {project.award && (
            <div className="case-award-chip">
              <span aria-hidden>★</span> {project.award}
            </div>
          )}
          <h1 className="case-title">
            {project.title}
            {!project.summary && project.researchQuestion && (
              <em className="case-title-em">{project.researchQuestion}</em>
            )}
          </h1>
          {(project.summary ?? project.intro) && (
            <p className="case-intro">
              {project.hook && <strong>{project.hook}</strong>}
              {project.summary ?? project.intro}
            </p>
          )}
          {project.facts && <p className="case-facts">{project.facts.join(", ")}</p>}
          {project.paper && <p className="case-facts case-paper">{project.paper}</p>}
          {project.liveUrl && (
            <a className="case-live-link" href={project.liveUrl}>
              {project.liveLabel ?? "Demo"} <span aria-hidden>↗</span>
            </a>
          )}
          {project.pdfUrl && (
            <a
              className="case-pdf-link"
              href={project.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span aria-hidden>↓</span> Download case PDF
            </a>
          )}
        </div>
        {!project.heroVideo && (
          <div className="case-hero-image-wrap">
            {/* The same loop as the card on the Projects page. */}
            <video
              src={`/work/loops/${project.slug}.mp4`}
              poster={`/work/loops/${project.slug}.jpg`}
              className="case-hero-image"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        )}
      </header>

      {/* Description (only show when no caseStudy is present, since caseStudy
          covers it more thoroughly) */}
      {!cs && (
        <section className="case-section">
          <div className="case-prose">
            <h2 className="case-h2">
              About <em>this work</em>
            </h2>
            <p className="case-paragraph">{project.description}</p>
            {project.intro && project.intro !== project.description && (
              <p className="case-paragraph">{project.intro}</p>
            )}
          </div>
        </section>
      )}

      {/* Rich case-study sections (when present).
          The demos and films follow "challenge"; the design questions and
          key decisions follow "strategy". */}
      {cs &&
        SECTION_META.flatMap(({ key, title, emphasis }) => {
          const text = cs[key];
          if (!text || typeof text !== "string") return [];
          const sectionMedia =
            cs.media?.filter((m) => m.section === key) ?? [];
          const pictures = sectionMedia.length > 0 && (
                <div className="case-media-stack">
                  {sectionMedia.map((m, i) => (
                    <Fragment key={i}>
                    {m.title && (
                      <div className="case-prose" style={{ marginTop: 32 }}>
                        <h3 style={{ fontSize: 20, fontWeight: 500, lineHeight: 1.3, margin: "0 0 8px" }}>{m.title}</h3>
                        <p className="case-paragraph" style={{ margin: 0 }}>{m.text}</p>
                      </div>
                    )}
                    <figure className="case-media-figure">
                      {m.kind === "video" ? (
                        <video
                          src={m.src}
                          poster={m.poster}
                          className="case-media-image case-media-video"
                          controls={!m.loop}
                          autoPlay={m.loop}
                          muted={m.loop}
                          loop={m.loop}
                          playsInline
                          preload="metadata"
                        />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={m.src}
                          alt={m.title ?? m.caption ?? ""}
                          className="case-media-image"
                          loading="lazy"
                        />
                      )}
                      {m.caption && (
                        <figcaption className="case-media-caption">
                          {m.caption}
                        </figcaption>
                      )}
                    </figure>
                    </Fragment>
                  ))}
                </div>
              );
          const textFirst = sectionMedia.some((m) => m.title);
          const mainSection = (
            <section key={key} id={key} className="case-section">
              <h2 className="case-h2">
                {title} <em>{emphasis}</em>
              </h2>
              {key !== "challenge" && !textFirst && pictures}
              <div className="case-prose">
                {key === "results" && !project.summary && cs.impact && (
                  <p className="case-paragraph">{cs.impact}</p>
                )}
                <ProseBlock text={text} full={key === "challenge" && Boolean(filmLast)} />
              </div>
              {(textFirst || (key === "challenge" && filmLast)) && pictures}
              {(() => {
                const sectionSplines =
                  project.splineEmbeds?.filter(
                    (s) => s.section === key && s.emphasis !== "live-demo"
                  ) ?? [];
                if (sectionSplines.length === 0) return null;
                return (
                  <div className="case-spline-stack">
                    {sectionSplines.map((scene, i) => {
                      const isLiveDemo = scene.emphasis === "live-demo";
                      const isPano = scene.emphasis === "panoramic";
                      return (
                        <div
                          key={i}
                          className={
                            "case-spline-tile" +
                            (isLiveDemo ? " case-spline-tile-live-demo" : "")
                          }
                        >
                          {isLiveDemo && (
                            <div className="case-live-demo-eyebrow eyebrow">
                              ★ Live Demo
                            </div>
                          )}
                          <div
                            className={
                              "case-spline-frame-wrap" +
                              (isLiveDemo ? " case-spline-frame-wrap-tall" : "") +
                              (isPano ? " case-spline-frame-wrap-pano" : "")
                            }
                          >
                            {scene.url.endsWith(".splinecode") ? (
                              <Spline scene={scene.url} className="case-spline-react" />
                            ) : (
                              <iframe
                                src={scene.url}
                                className="case-spline-frame"
                                loading="lazy"
                                allow="autoplay; fullscreen; xr-spatial-tracking"
                                allowFullScreen
                                title={
                                  scene.caption ??
                                  `${project.title} 3D scene ${i + 1}`
                                }
                              />
                            )}
                          </div>
                          {scene.caption && (
                            <div className="case-spline-caption">
                              {scene.caption}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </section>
          );

          if (key === "strategy" && hasDecisions) {
            return [
              mainSection,
              <section
                key={`${key}-decisions`}
                id="decisions"
                className="case-section case-decision-section"
              >
                <div className="case-prose">
                  <div className="eyebrow case-decision-eyebrow">Design logic</div>
                  <h2 className="case-h2">
                    Questions &amp; <em>Key Decisions</em>
                  </h2>
                </div>
                {cs.designQuestions && cs.designQuestions.length > 0 && (
                  <div className="case-question-list">
                    {cs.designQuestions.map((question, i) => (
                      <article key={question} className="case-question-card">
                        <span className="case-question-index">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p>{question}</p>
                      </article>
                    ))}
                  </div>
                )}
                {cs.keyDecisions && cs.keyDecisions.length > 0 && (
                  <div className="case-decision-grid">
                    {cs.keyDecisions.map((decision, i) => (
                      <details
                        key={decision.title}
                        className="case-decision-card"
                      >
                        <summary className="case-decision-summary">
                          <span className="case-decision-index">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="case-decision-summary-main">
                            <span className="case-decision-label">
                              Key decision
                            </span>
                            <span className="case-decision-title">
                              {decision.title}
                            </span>
                            <span className="case-decision-preview">
                              {previewText(decision.problem || decision.decision)}
                            </span>
                          </span>
                          <span className="case-decision-toggle" aria-hidden>
                            +
                          </span>
                        </summary>
                        <dl className="case-decision-details">
                          <div>
                            <dt>Problem</dt>
                            <dd>{decision.problem}</dd>
                          </div>
                          <div>
                            <dt>Decision</dt>
                            <dd>{decision.decision}</dd>
                          </div>
                          <div>
                            <dt>Why it worked</dt>
                            <dd>{decision.why}</dd>
                          </div>
                          {decision.outcome && (
                            <div>
                              <dt>Outcome</dt>
                              <dd>{decision.outcome}</dd>
                            </div>
                          )}
                        </dl>
                      </details>
                    ))}
                  </div>
                )}
              </section>,
            ];
          }
          if (key === "implementation" && filmLast) {
            return [mainSection, probe && <Fragment key="probe">{probe}</Fragment>];
          }
          if (key === filmLast) {
            return [mainSection, film && <Fragment key="film">{film}</Fragment>];
          }
          if (key === "challenge" && !filmLast) {
            return [
              mainSection,
              showcase,
              pictures && (
                <section key="challenge-pictures" className="case-section">
                  {pictures}
                </section>
              ),
            ];
          }
          return [mainSection];
        })}

      {/* Placeholder for projects without caseStudy yet */}
      {!cs && (
        <section className="case-section">
          <div className="case-prose">
            <h2 className="case-h2">
              Process <em>&amp; reflection</em>
            </h2>
            <p className="case-paragraph case-paragraph-muted">
              Detailed case study with research, design strategy, implementation,
              outcomes, and lessons learned is coming soon.
            </p>
          </div>
        </section>
      )}

      {/* Full role, time and team */}
      <section className="case-section">
        <dl className="case-credits">
          {[
            ["Field", project.type],
            ["Role", cs?.role],
            ["Timeline", cs?.timeline ?? String(project.year)],
            ["Team", cs?.team],
            ["Themes", THEMES[project.slug]?.join(", ")],
            ["Course", COURSES[project.slug]?.join(", ")],
          ].map(
            ([label, value]) =>
              value && (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              )
          )}
        </dl>
      </section>

      {/* More work */}
      {otherProjects.length > 0 && (
        <section className="case-section case-more">
          <div className="eyebrow case-more-eyebrow">Continue exploring</div>
          <h2 className="case-h2">
            Other <em>work</em>
          </h2>
          <div className="case-more-grid">
            {otherProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="case-more-card"
                replace={inWindow}
                scroll={!inWindow}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/work/loops/${p.slug}.jpg`} alt={p.title} className="case-more-image" />
                <div className="case-more-meta">
                  <div className="case-more-title">{p.title}</div>
                  <div className="case-more-desc">{p.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {!inWindow && (
      <footer className="case-footer">
        <Link href="/work" className="case-footer-home">
          ← Back to all work
        </Link>
        <a className="case-footer-email" href="mailto:julianyutongzhu@gmail.com">
          julianyutongzhu@gmail.com ↗
        </a>
      </footer>
      )}
    </>
  );
}
