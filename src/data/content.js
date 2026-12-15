import { socials } from "@/config/site"

/** Typed biography on the home screen — one array entry per rendered line. */
export const heroLines = ["ASTRATHON 1.0", "Beyond the Bounds of Possibility"]

export const heroLinks = [
  // Hidden for now — uncomment to bring DeadSide back.
  // {
  //   label: "DeadSide↗",
  //   href: "https://deadside-blog.vercel.app/",
  //   description: "Visit DeadSide (opens in a new tab)",
  // },
]

export const about = {
  kicker: "01 // ABOUT US",
  title: "ABRAXAS × ASTRATHON",
  paragraphs: [
    "Abraxas is the Engineering Physics club of NIT Hamirpur—a community of builders, physicists, and problem-solvers pushing beyond textbook theory into real-world experimentation and computation.",
    "Astrathon is Abraxas's flagship hackathon built around the intersection of Physics × AI, where participants tackle challenges spanning scientific machine learning, simulations, astrophysics, quantum-inspired computing, and intelligent systems.",
    "At its core, Astrathon brings together coders, researchers, and engineers for an intense sprint of first-principles thinking, rapid prototyping, and bold ideas without artificial boundaries.",
  ],
}

export const contactLinks = [
  { label: "Instagram↗", href: socials.instagram, description: "Visit the Instagram profile of Alaa Younsi (opens in a new tab)" },
  { label: "X↗", href: socials.x, description: "Visit the X profile of Alaa Younsi (opens in a new tab)" },
  { label: "Book a meeting↗", href: "/start", description: "Book a meeting with Alaa Younsi", internal: true },
]

export const projectsHeading = "■ Development & Design Projects"
