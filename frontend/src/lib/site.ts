/**
 * Site-wide facts shared by the metadata, robots.txt, and the sitemap. The address is always the production one, even in
 * the test stack: the same image runs in both, and only production should show up in search results.
 */
export const site = {
  name: "Andrea Cossio",
  url: "https://andreacossio.com",
  title: "Andrea Cossio | Software Engineer",
  description: "Software engineer in Zurich, with a few side projects.",
};
