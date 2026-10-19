const configuredOrigin = process.env.PUBLIC_ORIGIN;
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const deploymentDomain = process.env.VERCEL_URL;

export const siteOrigin = configuredOrigin
  ? new URL(configuredOrigin).origin
  : productionDomain
    ? `https://${productionDomain}`
    : deploymentDomain
      ? `https://${deploymentDomain}`
      : "http://127.0.0.1:3000";
