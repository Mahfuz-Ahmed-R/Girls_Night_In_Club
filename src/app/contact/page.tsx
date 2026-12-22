import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact — ${SITE_CONFIG.brand}`,
  description: `Contact ${SITE_CONFIG.brand} through our Pinterest profile ${SITE_CONFIG.pinterest}.`,
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <div className="article-wrap">
      <h1>Contact {SITE_CONFIG.brand}</h1>
      <p className="standfirst">
        Questions, corrections, or feedback on a guide? The way to reach us is
        through our Pinterest profile.
      </p>
      <div className="tool-box">
        <h2>Pinterest: {SITE_CONFIG.pinterest}</h2>
        <p>
          Save a pin, comment on it, or message us there and tell us which
          guide you mean. We read corrections about quantities, timings,
          allergen labels and broken links, and update the guide when a
          correction checks out.
        </p>
        <p>
          <a
            href="https://www.pinterest.com/girlsnightinclub/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Open {SITE_CONFIG.pinterest} on Pinterest
          </a>
        </p>
        <p style={{ color: "var(--muted)" }}>
          We do not run a contact form or publish an email address on this
          site, so nothing you type here is collected or sent.
        </p>
      </div>
    </div>
  );
}
