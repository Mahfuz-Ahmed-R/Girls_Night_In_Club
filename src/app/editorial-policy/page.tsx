import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Editorial Policy — ${SITE_CONFIG.brand}`,
  description: `How ${SITE_CONFIG.brand} writes hosting guides, labels estimates and handles corrections.`,
  alternates: { canonical: `${SITE_URL}/editorial-policy` },
};

export default function EditorialPolicyPage() {
  return (
    <div className="article-wrap">
      <h1>Editorial Policy</h1>
      <p className="standfirst">{SITE_CONFIG.honestyNote}</p>
      <p>
        Every guide on {SITE_CONFIG.brand} is an original hosting plan written
        to deliver what its title promises: the topics, projects, quantities,
        timings or checklist named in the title are on the page, without
        hidden paywalls.
      </p>
      <h2>No invented experience</h2>
      <p>
        We do not publish invented personal anecdotes, fake reviews, fake
        credentials or made-up reader statistics. Where a guide gives costs,
        quantities or timings, they are planning estimates for the group size
        stated, and the guide says so.
      </p>
      <h2>Photos</h2>
      <p>
        Photos are illustrative stock photographs chosen to match each theme.
        They are not photos of our own parties, homes or guests, and captions
        label them as illustrative stock photos.
      </p>
      <h2>Food, drink and allergies</h2>
      <p>
        Guides are alcohol-free-friendly by default. Shared-food guides remind
        hosts to ask about allergies in advance and label common allergens.
        Nothing on this site is medical or dietary advice; guests with
        allergies should check ingredients themselves.
      </p>
      <h2>Updates and corrections</h2>
      <p>
        Guides show published and updated dates. Corrections sent through our
        Pinterest profile, {SITE_CONFIG.pinterest}, via the{" "}
        <Link href="/contact">contact page</Link> are checked and, when right,
        folded into the guide with a new updated date.
      </p>
    </div>
  );
}
