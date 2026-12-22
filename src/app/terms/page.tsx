import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Terms of Use — ${SITE_CONFIG.brand}`,
  description: `Terms of use for ${SITE_CONFIG.brand}.`,
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="article-wrap">
      <h1>Terms of Use</h1>
      <p className="standfirst">Last updated: 2026-12-22</p>
      <p>
        By accessing {SITE_CONFIG.brand}, you agree to use our guides,
        checklists and printable sheets for personal, non-commercial
        informational purposes.
      </p>
      <h2>Informational purpose</h2>
      <p>
        All content is general hosting and planning information. Costs,
        quantities and timings are estimates for the group sizes stated.
        Nothing here is professional medical, dietary, financial or legal
        advice. Check ingredients and allergen labels yourself, supervise
        candles and hot equipment, and adapt plans to your guests and space.
      </p>
      <h2>Intellectual property</h2>
      <p>
        Original articles, layouts and printable sheets on this site belong
        to {SITE_CONFIG.brand}. You may print or download checklists and
        printable sheets for personal use. Photographs are illustrative stock
        images used under their respective licences and remain the property
        of their photographers and licensors.
      </p>
    </div>
  );
}
