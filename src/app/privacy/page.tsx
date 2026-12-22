import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_CONFIG.brand}`,
  description: `Privacy policy for ${SITE_CONFIG.brand}.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="article-wrap">
      <h1>Privacy Policy</h1>
      <p className="standfirst">Last updated: 2026-12-22</p>
      <p>
        {SITE_CONFIG.brand} is a static website. We do not run accounts,
        comments or a contact form, and we do not collect names or email
        addresses on this site. Contact happens through our Pinterest profile,
        which is covered by Pinterest&apos;s own privacy policy.
      </p>
      <h2>Analytics</h2>
      <p>
        The site may use web analytics (such as Google Analytics 4) when
        configured by the site owner, to understand which guides are read and
        to improve speed. Analytics tools typically record page views, device
        type and approximate location, and may set cookies.
      </p>
      <h2>Local storage on your device</h2>
      <p>
        Interactive checklists, saved-guide bookmarks and the light/dark theme
        choice store small values in your own browser via localStorage. That
        data stays on your device, is not sent to us, and can be cleared in
        your browser settings.
      </p>
      <h2>Cookies and advertising</h2>
      <p>
        No advertising sellers are currently listed for this site. If
        advertising is enabled in the future, this policy will be updated
        before or when it starts, and you can manage cookies in your browser
        settings at any time.
      </p>
      <h2>External links</h2>
      <p>
        Links to Pinterest and share buttons take you to those services,
        which handle your data under their own policies.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent through our Pinterest
        profile, {SITE_CONFIG.pinterest}, via the{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </div>
  );
}
