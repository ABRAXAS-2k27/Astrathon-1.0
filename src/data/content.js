import { socials } from "@/config/site"

/** Typed cover copy on the home screen - one array entry per rendered line. */
export const heroLines = ["ASTRATHON 2027", "Beyond the Boundaries of Possibility"]

export const heroLinks = [
  // Hidden for now — uncomment to bring DeadSide back.
  // {
  //   label: "DeadSide↗",
  //   href: "https://deadside-blog.vercel.app/",
  //   description: "Visit DeadSide (opens in a new tab)",
  // },
]

export const about = {
  kicker: "TEAM ABRAXAS // NIT HAMIRPUR",
  title: "ABOUT TEAM ABRAXAS",
  paragraphs: [
    "Team Abraxas is the departmental club of the Department of Physics and Photonic Science at NIT Hamirpur. We take physics beyond the classroom through workshops, hands-on projects, and technical events.",
    "We help students turn scientific ideas into real-world solutions. Astrathon brings that spirit to a 24-hour physics-based hackathon, where students build, learn, and share working projects.",
  ],
  activities: [
    { title: "Workshops", description: "Explore physics beyond textbook theory." },
    { title: "Hands-on projects", description: "Learn through real-world experimentation and computation." },
    { title: "Technical events", description: "Share ideas, skills, and discoveries with the student community." },
    { title: "Development and design", description: "Turn scientific ideas into working projects and prototypes." },
  ],
}

export const contactLinks = [
  { label: "Instagram↗", href: socials.instagram, description: "Visit the Instagram profile of TEAM ABRAXAS (opens in a new tab)" },
]

export const projectsHeading = "■ Development & Design Projects"
