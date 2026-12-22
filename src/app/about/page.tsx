import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About — ${SITE_CONFIG.brand}`,
  description: `About ${SITE_CONFIG.brand}: cozy, alcohol-free-friendly girls' night in guides with honest estimates and illustrative stock photos.`,
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  const posts = getAllPosts();
  return (
    <div className="article-wrap">
      <h1>About {SITE_CONFIG.brand}</h1>
      <p className="standfirst">{SITE_CONFIG.tagline}</p>
      <p>
        {SITE_CONFIG.aboutSummary} The site currently publishes {posts.length}{" "}
        guides across {SITE_CONFIG.categories.length} themes, from presentation
        nights and craft nights to adult sleepovers and snack boards. Each
        guide gives group size, prep time, quantities, a timed flow and a
        checklist, so a plan can be run as written.
      </p>
      <h2>How we host</h2>
      <p>
        Our default is alcohol-free-friendly: sparkling lemonade, iced tea and
        berry coolers are the main drinks, not an afterthought. We remind
        hosts to ask about allergies when inviting and to label nuts, dairy,
        gluten, egg and soy on shared dishes, with a separate allergy-aware
        option where food is shared.
      </p>
      <h2>Editorial honesty</h2>
      <p>{SITE_CONFIG.honestyNote}</p>
      <p>
        Guides are published under the {SITE_CONFIG.brand} name. We do not
        invent personal tests, expert credentials, reader numbers or
        guaranteed outcomes. Costs, quantities and timings are planning
        estimates and are labelled as such; your shop, group and room will
        move them. Photos are illustrative stock photographs, not pictures of
        our own parties.
      </p>
      <h2>Corrections</h2>
      <p>
        If a quantity, timing or link looks wrong, tell us through our
        Pinterest profile, {SITE_CONFIG.pinterest}, via the{" "}
        <Link href="/contact">contact page</Link>. Guides show their published
        and updated dates.
      </p>
    </div>
  );
}
