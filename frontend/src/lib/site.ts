/**
 * Site-wide facts shared by the metadata, robots.txt, and the sitemap. The address is always the production one, even in
 * the test stack: the same image runs in both, and only production should show up in search results.
 */
export const site = {
  name: "Andrea Cossio",
  url: "https://andreacossio.com",
  title: "Andrea Cossio | Senior Appian Developer",
  description:
    "Andrea Cossio is a Senior Appian Developer in Zurich who digitizes complex enterprise workflows and builds full-stack apps and self-hosted infrastructure on the side.",
};
