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
  number: "05",
  kicker: "ORBITAL PRIZE MANIFEST",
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

export const championPrizes = [
  {
    id: "second",
    rank: "2nd Place",
    perks: "Silver Crest + Cloud Credits + Fast-Track Review",
    celestial: "exoplanet",
    baseSpeed: 18,
    position: "left",
  },
  {
    id: "first",
    rank: "1st Place",
    perks: "Quantum Trophy + Cloud Credits + Research Mentorship",
    celestial: "quantum-core",
    baseSpeed: 24,
    position: "center",
  },
  {
    id: "third",
    rank: "3rd Place",
    perks: "Bronze Crest + Cloud Credits + Hardware Swag",
    celestial: "planetoid",
    baseSpeed: 15,
    position: "right",
  },
]

export const wavePrizeCategories = [
  {
    id: "02",
    title: "Best in Quantum and Emerging Technologies",
    tag: "QUANTUM & EMERGING TECH",
    sponsorNote: "CATEGORY SPONSORSHIP OPEN",
    focus: "Quantum computing, quantum sensing, advanced materials, and next-generation deep-tech builds.",
    planet: "quantum",
    accent: "#38bdf8",
    secondary: "#a78bfa",
    baseSpeed: 22,
  },
  {
    id: "03",
    title: "Cosmos: Space and Astrophysics",
    tag: "SPACE & ASTROPHYSICS",
    sponsorNote: "CATEGORY SPONSORSHIP OPEN",
    focus: "Satellites, telescope pipelines, exoplanet detection, and tools built to decode the cosmos.",
    planet: "cosmos",
    accent: "#a78bfa",
    secondary: "#38bdf8",
    baseSpeed: 16,
  },
  {
    id: "04",
    title: "Energy and Earth Systems",
    tag: "CLEAN ENERGY & CLIMATE",
    sponsorNote: "CATEGORY SPONSORSHIP OPEN",
    focus: "Clean energy forecasting, climate telemetry, seismic alert systems, and planetary sustainability.",
    planet: "energy",
    accent: "#2dd4bf",
    secondary: "#38bdf8",
    baseSpeed: 19,
  },
  {
    id: "05",
    title: "Open Innovation in Physics",
    tag: "OPEN PHYSICS FRONTIER",
    sponsorNote: "CATEGORY SPONSORSHIP OPEN",
    focus: "Original lab instruments, interactive physics simulators, and cross-disciplinary breakthroughs.",
    planet: "physics",
    accent: "#60a5fa",
    secondary: "#f59e0b",
    baseSpeed: 20,
  },
  {
    id: "06",
    title: "Beginner Hack",
    tag: "FIRST-TIME BUILDERS",
    sponsorNote: "SPECIAL AWARD",
    focus: "Standout working prototype engineered by a team making their first hackathon debut.",
    planet: "beginner",
    accent: "#7dd3fc",
    secondary: "#c4b5fd",
    baseSpeed: 17,
  },
  {
    id: "07",
    title: "All-Girls Team",
    tag: "WOMEN IN SCIENCE & TECH",
    sponsorNote: "SPECIAL AWARD",
    focus: "Highest-impact physics and engineering solution built by an all-women team.",
    planet: "all-girls",
    accent: "#f472b6",
    secondary: "#a78bfa",
    baseSpeed: 21,
  },
  {
    id: "08",
    title: "Postgraduate Hack",
    tag: "M.SC / M.TECH RESEARCH",
    sponsorNote: "SPECIAL AWARD",
    focus: "Deepest research rigor, mathematical modeling, and experimental execution by PG innovators.",
    planet: "postgraduate",
    accent: "#818cf8",
    secondary: "#38bdf8",
    baseSpeed: 25,
  },
]

export const contactSection = {
  kicker: "Organisers",
  title: "Meet the team behind Astrathon.",
  intro: "Connect with the Astrathon organisers for event, registration, and participation questions.",
  emails: ["24bph025@nith.ac.in", "24bph009@nith.ac.in"],
  website: "https://astrathon-1-0.vercel.app",
  coordinators: [
    { name: "Anshu Roy", role: "Club Coordinator", phone: "+91-7738385936" },
    { name: "Arun Thakur", role: "Club Coordinator", phone: "+91-9317740731" },
  ],
  faculty: { name: "Dr. Arvind K. Gathania", role: "Faculty Incharge, Team Abraxas" },
}

export const faqSection = {
  kicker: "Frequently asked",
  title: "Questions, answered.",
}

export const faqs = [
  {
    question: "Who can participate in Astrathon?",
    answer: "Astrathon is open to B.Tech, B.Sc, M.Tech, M.Sc, and integrated degree students from colleges across India.",
  },
  {
    question: "Is registration free?",
    answer: "Yes. Registration for Astrathon is completely free.",
  },
  {
    question: "How long is the hackathon?",
    answer: "Astrathon is a 24-hour hackathon scheduled for 30-31 January 2027.",
  },
  {
    question: "Can teams use hardware or AI?",
    answer: "Yes. Teams may use software, hardware, AI, simulations, or any technology that helps them build a working physics-based solution.",
  },
  {
    question: "How do I register?",
    answer: "Use the Register button in the navigation to open the registration page and submit your team details.",
  },
]
