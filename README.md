# Astrathon

Astrathon is the official hackathon website for **ABRAXAS 2K27**. It provides an event-focused, space-themed interface built for participants, visitors, and organizers.

#### Tech Stack

- React and React Router
- Vite
- Tailwind CSS
- GSAP with ScrollTrigger
- Motion for React
- Three.js with React Three Fiber and Drei
- Lucide React
- ESLint

## Folder Structure

```text
Astrathon-1.0/
├── public/
│   ├── assets/                # Images served directly by the app
│   └── fonts/                 # Self-hosted fonts and font licenses
├── src/
│   ├── assets/                # Imported logos and images
│   ├── components/
│   │   ├── about/             # About-section visuals
│   │   ├── sections/
│   │   │   └── event/         # Mission, eligibility, timeline, tracks, prizes, etc.
│   │   │       └── _archive/  # Archived event-section components
│   │   ├── ui/                 # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── RegistrationPage.jsx
│   │   └── SpaceBackground.jsx
│   ├── config/                # Site configuration
│   ├── data/                  # Event content, tracks, and timeline data
│   ├── hooks/                 # Reusable React hooks
│   ├── lib/                   # Canvas, black-hole, and date utilities
│   ├── prototype/             # Standalone comet prototype
│   ├── App.jsx                # App shell and page routes
│   ├── index.css              # Global styles and theme
│   └── main.jsx               # Main React entry point
├── comet-prototype.html       # Separate prototype page entry
├── index.html                 # Main website page entry
├── eslint.config.js           # ESLint configuration
├── package.json               # Dependencies and npm scripts
├── vite.config.js             # Vite configuration
└── README.md
```

## Pages

- `/` — Astrathon 2027 event website
- `/register` — Registration form preview
- `/comet-prototype.html` — Standalone comet animation prototype

## Setup Instructions

Follow these steps to run the project on a local machine.

### 1. Prerequisites

Install the following tools:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm, included with Node.js
- Git

Verify the installations:

```bash
node --version
npm --version
git --version
```

### 2. Clone the Repository

```bash
git clone https://github.com/ABRAXAS-2k27/Astrathon-1.0.git
cd Astrathon-1.0
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:5173`.

### 5. Available Commands

```bash
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Check the project for lint errors
```

## Team Development Workflow

1. Pull the latest changes from the main branch.
2. Create a separate branch for each feature or fix.
3. Make and test your changes locally.
4. Run `npm run lint` and `npm run build` before submitting.
5. Commit your work and open a pull request.

## Contributing

Please keep components reusable and follow the existing folder structure. Place reusable UI in `src/components/`, imported media in `src/assets/`, and files that should be served directly in `public/`.
