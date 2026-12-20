// Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every build, so this follows
// whatever domain the site is served from without hard coding it.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = productionHost
  ? `https://${productionHost}`
  : "http://localhost:3000";
