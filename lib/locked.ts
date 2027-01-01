// Unfinished works, opened with a four digit code. Only the names live here: this repository is
// public, so each work is a file called <slug>.html in the private Vercel Blob store.
// The pictures in public/work/locked/ are blurred before they get here: <slug>.jpg is the card,
// <slug>-page.jpg stands behind the frosted glass until the code is right.
export type LockedWork = { slug: string; title: string; year: number; line?: string };

export const LOCKED: LockedWork[] = [
  { slug: "screening-booking", title: "Film society booking", year: 2026, line: "A mini program for booking seats at film screenings" },
  { slug: "pulse", title: "Pulse", year: 2025, line: "Listening to a forest as it recovers from fire" },
  { slug: "symposium", title: "Design Futures Symposium", year: 2025, line: "A line that opens into many futures" },
  { slug: "neurodiverse-world", title: "Neurodiverse World", year: 2024, line: "A system map, a fidget ring and a 2035 vision for ADHD" },
];
