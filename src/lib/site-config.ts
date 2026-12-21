export const SITE_CONFIG = {
  "brand": "Girls Night In Club",
  "slugName": "girlsnightinclub",
  "tagline": "Cozy girls' night in ideas: craft nights, presentation nights, adult sleepovers, and budget hosting.",
  "heroTitle": "Girls Night In Club: Cozy Hosting Made Simple",
  "heroSubtitle": "Craft night supply lists, funny presentation night themes, snack boards, and stress-free hosting checklists.",
  "niche": "Cozy Hosting & Night-In Ideas",
  "pinterest": "@girlsnightinclub",
  "postRoute": "posts",
  "privacyRoute": "privacy",
  "extraLegal": "editorial-policy",
  "aboutSummary": "Girls Night In Club shares cozy, budget-friendly hosting guides for craft nights, presentation nights, journaling parties, and at-home movie nights.",
  "honestyNote": "All guides are original hosting ideas. We focus on cozy, non-alcoholic-centered nights and remind hosts to label common allergens.",
  "categories": [
    {
      "name": "Craft Night Ideas",
      "slug": "craft-night-ideas"
    },
    {
      "name": "Presentation Night Ideas",
      "slug": "presentation-night-ideas"
    },
    {
      "name": "Adult Sleepover Ideas",
      "slug": "adult-sleepover-ideas"
    },
    {
      "name": "Galentine's Party Ideas",
      "slug": "galentines-party-ideas"
    },
    {
      "name": "Journaling Party Ideas",
      "slug": "journaling-party-ideas"
    },
    {
      "name": "Movie Night at Home",
      "slug": "movie-night-at-home"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://girls-night-in-club.pages.dev').replace(/\/+$/, '');
