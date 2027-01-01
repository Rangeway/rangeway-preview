/**
 * Site-wide configuration. The crawler policy comes from site.config.mjs so the
 * robots file and the meta tag change together at production cutover.
 */
import { SITE_NOINDEX, SITE_ORIGIN } from "../site.config.mjs";

export const SITE = {
  name: "Current Mile",
  legalName: "Rangeway Energy, Inc.",
  tagline: "Rest well. Leave charged.",
  description:
    "America's first hospitality-driven EV charging network. Designed by hospitality operators, with the stop as the product.",
  origin: SITE_ORIGIN,
  email: "hello@currentmile.com",
  phone: "+16502002423",
  phoneDisplay: "(650) 200-2423",
  address: {
    street: "2661 Market Street",
    suite: "STE 85787",
    city: "San Francisco",
    region: "CA",
    postal: "94114",
    country: "US",
  },
  noindex: SITE_NOINDEX,
};

export const LINKS = {
  fieldNotes: "https://newsletter.currentmile.com/",
  fieldNotesSignup: "https://fec51b97.sibforms.com/serve/MUIFAHY2SNJDSFzffqpsGmQE5qXFdLnU86kZv-5WivLPaSbI7mr2knog1d5EE2iuKsP65Lj9ycZYUdTauytAxJ3gGH86R8zyH5AOK4wy9nBXM_b3UtTx9OJEGaEpTrUdWUqJu2ymA6aESGsahIuxbz0VpqAq0nGJPYzgPYdgFK8cmxohDs0TtGpZ_-wM-SDa53JCbk0IGP8gKfUCNQ==",
  newsroom: "https://newsroom.currentmile.com",
  investorPortal: "https://investors.currentmile.com",
  linkedinJobs: "https://www.linkedin.com/company/currentmile/jobs/",
  bluesky: "https://bsky.app/profile/currentmile.com",
  instagram: "https://instagram.com/CurrentMileEV",
  linkedin: "https://www.linkedin.com/company/currentmile",
  x: "https://x.com/CurrentMileEV",
} as const;
