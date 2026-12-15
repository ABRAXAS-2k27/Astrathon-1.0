/**
 * Every piece of identity data lives here: the HTML head, the JSON-LD graph,
 * the sitemap and the UI all read from this one object.
 */
export const site = {
  name: "TEAM ABRAXAS",
  handle: "ashv3il",
  tagline: "BEYOND THE SENTIENT",
  // /** Injected from `SITE_URL` in vite.config.ts — never hard-code it twice. */
  // url: __SITE_URL__,
  locale: "en",
  twitterHandle: "@ashv3il",
  description:
    "Team Abraxas is the engineering physics branch's departmental club - a vibrant community driven by passion for technology and discovery. We explore diverse physics disciplines from quantum computing to particle physics, creating technological innovations while unraveling universal mysteries. As physics enthusiasts, we've built a space where curiosity thrives and knowledge grows. Through engaging discussions, demonstrations, and groundbreaking discoveries, we're building a legacy that combines scientific exploration with practical innovation, inviting fellow enthusiasts to join us in pushing the boundaries of what's possible.",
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