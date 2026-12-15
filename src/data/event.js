export const mission = {
  number: "01",
  kicker: "About Astrathon",
  title: "Physics, put to work.",
  paragraphs: [
    "Astrathon is a 24-hour physics-based hackathon by Team Abraxas, NIT Hamirpur. Students build working solutions to real-world problems rooted in physics.",
    "Teams can use AI, software, hardware, simulations, or any other technology. Researchers, academic experts, and industry mentors guide the teams, and an expert jury judges the final demos.",
  ],
  imageCaption: "30-31 JANUARY 2027 · NIT HAMIRPUR",
}

export const tracksSection = {
  number: "02",
  kicker: "Four tracks",
  title: "Find your frontier.",
  intro: "Each track connects a frontier of physics with practical, buildable ideas.",
}

export const tracks = [
  {
    id: "quantum",
    name: "Quantum and Emerging Technologies",
    focus: "Quantum computing, quantum sensing, advanced materials, and next-generation technologies built on physics.",
    example: "A quantum circuit simulator or a low-cost precision sensor.",
    tags: ["Quantum computing", "Sensing", "Advanced materials"],
  },
  {
    id: "cosmos",
    name: "Cosmos: Space and Astrophysics",
    focus: "Satellites, telescopes, space data, and tools that help us study the universe.",
    example: "A tool to detect exoplanets from telescope data or a satellite tracking system.",
    tags: ["Astronomy", "Space data", "Satellites"],
  },
  {
    id: "energy",
    name: "Energy and Earth Systems",
    focus: "Clean energy, climate, weather, earthquakes, and a more sustainable planet.",
    example: "A solar output predictor or an early earthquake alert system.",
    tags: ["Clean energy", "Climate", "Earth systems"],
  },
  {
    id: "open-innovation",
    name: "Open Innovation in Physics",
    focus: "Any idea rooted in physics that does not fit the other tracks.",
    example: "A physics learning tool or a smart lab instrument.",
    tags: ["Open track", "Learning", "Lab tools"],
  },
]

export const eligibilitySection = {
  number: "03",
  kicker: "Who can participate",
  title: "Bring your curiosity.",
  intro: "Open to B.Tech, B.Sc, M.Tech, M.Sc, and integrated students from any college.",
  registration: "Registration is free.",
  linkLabel: "View key dates",
}

export const eligiblePrograms = ["B.Tech", "B.Sc", "M.Tech", "M.Sc", "Integrated"]

export const expectedTurnout = [
  { value: "400+", label: "projected registrations" },
  { value: "250+", label: "projected participants" },
  { value: "60+", label: "projected project submissions" },
]

export const timelineSection = {
  number: "04",
  kicker: "Key dates",
  title: "Mark your calendar.",
  intro: "Registration opens on 20 December 2026. The 24-hour hackathon runs from 30 to 31 January 2027.",
}

export const timelinePhases = [
  {
    date: "20 DEC 2026",
    title: "Registrations open",
    description: "Free registration opens for eligible students from colleges across India.",
  },
  {
    date: "24 JAN 2027",
    title: "Registrations close",
    description: "Last day to register for Astrathon 2027.",
  },
  {
    date: "30 JAN 2027",
    title: "Day 1 - Opening and hacking begins",
    description: "Opening ceremony, team briefing, and the start of the build sprint at NIT Hamirpur.",
  },
  {
    date: "31 JAN 2027",
    title: "Day 2 - Final demos, judging, and awards",
    description: "Teams present their projects to the expert jury, followed by the awards.",
  },
]

export const sponsorSection = {
  number: "05",
  kicker: "Why sponsor Astrathon?",
  title: "Meet the next generation of builders.",
  intro: "Reach curious, capable students working across science, engineering, and technology.",
  trackOffer: "Sponsors can own a track and define a problem statement for participants.",
  prizeOffer: "Sponsor a prize category and put your brand on the award.",
  linkLabel: "Discuss sponsorship",
}

export const sponsorBenefits = [
  {
    title: "Talent acquisition",
    description: "Connect with skilled students in physics, engineering, and computing, and meet potential recruits.",
  },
  {
    title: "Early access to innovation",
    description: "See new ideas in quantum technology, space, energy, and AI as students build them.",
  },
  {
    title: "Brand visibility",
    description: "Put your brand in front of students, faculty, researchers, and industry experts.",
  },
  {
    title: "A niche audience",
    description: "Reach a deep-tech, science-minded community beyond a typical coding hackathon.",
  },
  {
    title: "Media and promotion",
    description: "Be featured across the Astrathon website, social media, and event promotions.",
  },
]

// The sponsorship page in the source brief says to follow CSEC's structure.
// Keep only its published sponsor categories here; no contribution amounts were provided.
export const sponsorTiers = ["Gold Sponsor", "In-Kind Sponsor", "Media Partner"]

export const prizeSection = {
  number: "06",
  kicker: "Prize categories",
  title: "Celebrate every kind of breakthrough.",
  intro: "Awards recognize overall winners, track projects, and special categories.",
}

export const prizeCategories = [
  "Overall Winners - First, Second, and Third",
  "Best in Quantum and Emerging Technologies",
  "Best in Cosmos: Space and Astrophysics",
  "Best in Energy and Earth Systems",
  "Best in Open Innovation in Physics",
  "Best Beginner Hack",
  "Best All-Girls Team",
  "Best Postgraduate Hack",
]

export const contactSection = {
  kicker: "Partner with Astrathon",
  title: "Push physics beyond the boundaries of possibility.",
  intro: "Partner with Astrathon and help shape the next generation of scientists and innovators.",
  emails: ["24bph025@nith.ac.in", "24bph009@nith.ac.in"],
  website: "https://astrathon.vercel.app",
  coordinators: [
    { name: "Anshu Roy", role: "Club Coordinator", phone: "+91-7738385936" },
    { name: "Arun Thakur", role: "Club Coordinator", phone: "+91-9317740731" },
  ],
  faculty: { name: "Dr. Arvind K. Gathania", role: "Faculty Incharge, Team Abraxas" },
}
