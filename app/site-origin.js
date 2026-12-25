const canonicalOrigin = "https://www.powermetalwork.com";
const configuredOrigin = process.env.PUBLIC_ORIGIN;
const isProduction = process.env.VERCEL_ENV === "production";
const deploymentDomain = process.env.VERCEL_URL;

export const siteOrigin = configuredOrigin
  ? new URL(configuredOrigin).origin
  : isProduction
    ? canonicalOrigin
    : deploymentDomain
      ? `https://${deploymentDomain}`
      : "http://127.0.0.1:3000";
