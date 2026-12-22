import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function AuthorBox() {
  const initials = SITE_CONFIG.brand
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <aside className="author-box" aria-label="About this publication">
      <div className="author-avatar" aria-hidden="true">{initials}</div>
      <div className="author-info">
        <strong>{SITE_CONFIG.brand}</strong>
        <p>
          {SITE_CONFIG.aboutSummary} Guides are original hosting plans with
          estimated costs and timings; photos are illustrative stock images,
          not our own parties.
        </p>
        <div className="author-links">
          <Link href="/about">About &amp; Standards</Link>
          <span aria-hidden="true">·</span>
          <Link href="/contact">Contact via Pinterest</Link>
        </div>
      </div>
    </aside>
  );
}
