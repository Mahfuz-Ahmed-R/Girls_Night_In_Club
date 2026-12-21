import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Editorial Policy — ${SITE_CONFIG.brand}`,
  description: `How ${SITE_CONFIG.brand} researches and labels content.`,
  alternates: { canonical: `${SITE_URL}/editorial-policy` },
};

export default function EditorialPolicyPage() {
  return (
    <div className="article-wrap">
      <h1>Editorial Policy</h1>
      <p className="standfirst">{SITE_CONFIG.honestyNote}</p>
      <p>Every guide on {SITE_CONFIG.brand} is written to deliver the complete checklist, tutorial, recipe, or formula promised by its title without hidden paywalls.</p>
      <h2>No Invented Experience</h2>
      <p>We do not publish fake product reviews, fake before-and-after claims, or invented personal anecdotes. Untested ideas and modelled estimates are clearly labelled on the page.</p>
    </div>
  );
}
