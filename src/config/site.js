/**
 * Every piece of identity data lives here: the HTML head, the JSON-LD graph,
 * the sitemap and the UI all read from this one object.
 */
export const site = {
  name: "TEAM ABRAXAS",
  handle: "ashv3il",
  tagline: "BEYOND THE BOUNDARIES OF POSSIBILITY",
  // /** Injected from `SITE_URL` in vite.config.ts — never hard-code it twice. */
  // url: __SITE_URL__,
  locale: "en",
  twitterHandle: "@ashv3il",
  description:
    "Astrathon 2027 is a 24-hour physics-based hackathon by Team Abraxas, Department of Physics and Photonic Science, NIT Hamirpur. Join students building working solutions across quantum technology, space, energy, and physics-led open innovation on 30-31 January 2027.",
}

export const socials = { instagram: "https://www.instagram.com/team_abraxas", linkedin: "https://www.linkedin.com/company/abraxas-nith/" } ;

export const SECTIONS = ["home", "projects", "info", "contact"];

export const SECTION_LABELS = {
  home: "Home",
  projects: "Projects",
  info: "Info",
  contact: "Contact",
};

/** Per-section document titles — keeps deep links and browser history readable. */
export const SECTION_TITLES = {
  home: `${site.name} — Portfolio`,
  projects: `Projects — ${site.name}`,
  info: `Info — ${site.name}`,
  contact: `Contact — ${site.name}`,
};
