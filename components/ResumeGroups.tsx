import type { ResumeEntry } from "@/lib/artist";

/** Dated entries under headings. Styles live in app/artist/artist.css. */
export function ResumeGroups({
  groups,
}: {
  groups: { heading: string; entries: ResumeEntry[]; italic?: boolean }[];
}) {
  return (
    <div className="artist-resume">
      {groups.map((group) => (
        <div key={group.heading} className={`artist-resume-group ${group.italic ? "is-italic" : ""}`}>
          <h3>{group.heading}</h3>
          <ul>
            {group.entries.map((entry) => (
              <li key={entry.year + entry.title + entry.detail}>
                <span className="artist-resume-year">{entry.year}</span>
                <div>
                  {entry.href ? (
                    <a href={entry.href} className="artist-work-title">
                      {entry.title}
                    </a>
                  ) : (
                    <span className="artist-work-title">{entry.title}</span>
                  )}
                  <span className="artist-work-detail">{entry.detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
