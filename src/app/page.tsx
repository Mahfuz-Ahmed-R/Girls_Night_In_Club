import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { websiteJsonLd } from "@/lib/ld";
import { SITE_CONFIG } from "@/lib/site-config";
import { CountUp, HeroSlideshow, StatText, type SlideItem } from "@/components/MotionPrimitives";

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts.slice(0, 6);
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const heroMain = bySlug.get("funny-presentation-night-ideas") ?? posts[0];
  const heroSide = ["craft-night-ideas-for-adults", "girls-night-snack-board-ideas"]
    .map((s) => bySlug.get(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const totalChecklistSteps = posts.reduce((n, p) => n + (p.checklist?.length ?? 0), 0);
  const totalFaqs = posts.reduce((n, p) => n + p.faqs.length, 0);
  const categoryTiles = SITE_CONFIG.categories.map((cat) => {
    const inCat = posts.filter((p) => p.categorySlug === cat.slug);
    return { ...cat, count: inCat.length, cover: inCat[0] };
  });

  const stats = [
    { value: String(posts.length), label: "night-in guides" },
    { value: String(SITE_CONFIG.categories.length), label: "themes to pick from" },
    { value: String(totalChecklistSteps), label: "checklist steps inside" },
    { value: String(totalFaqs), label: "questions answered" },
    { value: "3", label: "photos in every guide" },
  ];

  const steps = [
    {
      n: "01",
      title: "Pick a theme",
      text: "Presentation night, craft night, sleepover, movie night — choose one of the six themes and one main activity everyone can join without pressure.",
    },
    {
      n: "02",
      title: "Prep supplies",
      text: "Work each guide's own checklist ahead of time: snacks labelled for allergies, drinks station ready, throws and pillows out, TV casting tested.",
    },
    {
      n: "03",
      title: "Host the night",
      text: "Follow the timed flow in each guide — arrivals and snacks, the main activity, then a relaxed wind-down. Sleepovers run to breakfast.",
    },
  ];

  const slides: SlideItem[] = [heroMain, ...heroSide, ...posts.slice(0, 4)]
    .filter((p, i, arr) => p && arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 4)
    .map((p) => ({
      src: p.image,
      alt: p.imageAlt,
      caption: `${p.title} · ${p.readTime}`,
      href: `/${SITE_CONFIG.postRoute}/${p.slug}`,
    }));
  const marqueeText = posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  ";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      <section className="hero hero-lively">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="kicker fade-up" style={{ animationDelay: "0.05s" }}>
                {SITE_CONFIG.niche} · <CountUp target={posts.length} /> guides
              </p>
              <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>
                Girls&rsquo; night in, <em className="hero-accent">made cozy.</em>
              </h1>
              <p className="lede hero-lede fade-up" style={{ animationDelay: "0.2s" }}>
                Craft nights, funny presentation nights, adult sleepovers and snack boards —
                real plans with supply lists, quantities, timings and checklists for small groups of friends.
                Alcohol-free friendly and allergy-aware, no big budget needed.
              </p>
              <form action={`/${SITE_CONFIG.postRoute}`} method="get" className="search-row fade-up" style={{ animationDelay: "0.28s" }}>
                <input
                  type="search"
                  name="q"
                  placeholder="Search craft night, sleepover, snack board..."
                  aria-label="Search guides"
                />
                <button type="submit" className="btn-primary">Search</button>
              </form>
              <div className="hero-chips fade-up" style={{ animationDelay: "0.34s" }} aria-label="Popular themes">
                {categoryTiles.slice(0, 4).map((cat) => (
                  <Link key={cat.slug} href={`/category/${cat.slug}`} className="chip">
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <HeroSlideshow slides={slides} ariaLabel="Featured night-in guides" />
          </div>

          <dl className="stat-strip fade-up" style={{ animationDelay: "0.38s" }} aria-label="What is inside">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <dt>{s.label}</dt>
                <dd><StatText value={s.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Browse by Theme</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>View all {posts.length} guides →</Link>
          </div>
          <div className="grid-cats grid-cats-photo">
            {categoryTiles.map((cat) => (
              <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-tile cat-tile-photo">
                {cat.cover && (
                  <Image src={cat.cover.image} alt={cat.cover.imageAlt} width={1200} height={800} />
                )}
                <span className="cat-tile-body">
                  <strong>{cat.name}</strong>
                  <span>
                    {cat.count} {cat.count === 1 ? "guide" : "guides"} · checklists &amp; supply lists
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-method">
        <div className="wrap">
          <div className="section-head">
            <h2>How Every Night Works</h2>
          </div>
          <ol className="method-grid">
            {steps.map((step) => (
              <li key={step.n} className="method-step">
                <span className="method-n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Latest Guides</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>See full archive →</Link>
          </div>
          <div className="grid-3">
            {featured.map((post) => (
              <article key={post.slug} className="card card-photo">
                <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>
                  <Image src={post.image} alt={post.imageAlt} width={1200} height={800} />
                </Link>
                <div className="card-body">
                  <span className="card-cat">{post.category}</span>
                  <h3>
                    <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="chip-row">
                    <span className="chip chip-small">{post.readTime}</span>
                    {post.keyFacts.slice(0, 2).map((f) => (
                      <span key={f.label} className="chip chip-small">
                        {f.label}: {f.value}
                      </span>
                    ))}
                    {post.checklist && (
                      <span className="chip chip-small">{post.checklist.length}-step checklist</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="tool-box">
            <h2>About {SITE_CONFIG.brand}</h2>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
              {SITE_CONFIG.aboutSummary} {SITE_CONFIG.honestyNote} Photos on this site are
              illustrative stock images, not our own parties.
            </p>
            <Link href="/about" className="btn-secondary">Read Editorial Standards</Link>
          </div>
        </div>
      </section>
    </>
  );
}
