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
  heading: "■ Things that i can do",
  intro: "I can do all sorts of digital services.",
  groups: [
    { label: "● Software Engineering & AI Systems", body: "Full-stack web development, AI SaaS agents, automation, Linux, networking, and security." },
    { label: "● Design, Content & Growth", body: "UI/UX design, visual content creation, and performance-driven digital marketing for products and brands." },
  ],
  links: [
    { label: "GitHub↗", href: socials.github, description: "Visit the GitHub profile of Alaa Younsi (opens in a new tab)" },
    // Hidden for now — uncomment to bring LeetCode back.
    // {
    //   label: "LeetCode↗",
    //   href: socials.leetcode,
    //   description: "Visit the LeetCode profile of Alaa Younsi (opens in a new tab)",
    // },
  ],
}

export const contactLinks = [
  { label: "Instagram↗", href: socials.instagram, description: "Visit the Instagram profile of Alaa Younsi (opens in a new tab)" },
  { label: "X↗", href: socials.x, description: "Visit the X profile of Alaa Younsi (opens in a new tab)" },
  { label: "Book a meeting↗", href: "/start", description: "Book a meeting with Alaa Younsi", internal: true },
]

export const projectsHeading = "■ Development & Design Projects"
