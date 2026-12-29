import type { Metadata } from "next";
import Link from "next/link";
import { CRAFT_ITEMS } from "@/lib/play";
import { CraftGallery } from "./CraftGallery";
import "./craft.css";

export const metadata: Metadata = {
  title: "Craft · Julian Zhu",
  description:
    "Interactive pieces, motion tests, 3D studies and type by Julian Zhu.",
};

export default function CraftPage() {
  return (
    <main className="craft">
      <header className="craft-header">
        <h1 className="craft-title">Craft</h1>
        <p className="craft-intro">
          Small pieces made to test a material, a movement or a tool. Three of
          them are live, so try moving them.
        </p>
      </header>

      <CraftGallery items={CRAFT_ITEMS} />

      <footer className="case-footer">
        <Link href="/work" className="case-footer-home">
          ← All projects
        </Link>
        <Link href="/artist" className="case-footer-email">
          Artist page →
        </Link>
      </footer>
    </main>
  );
}
