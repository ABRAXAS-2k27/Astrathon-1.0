# Astrathon

Astrathon is the official hackathon website for **ABRAXAS 2K27**. It provides an event-focused, space-themed interface built for participants, visitors, and organizers.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Motion
- Lucide React
- ESLint

## Folder Structure

```text
Astrathon/
├── public/
│   └── AbraxasLogo.png        # Public image asset
├── src/
│   ├── assets/                # Images and media used in the app
│   ├── components/            # Reusable React components
│   │   ├── Navbar.jsx
│   │   └── SpaceBackground.jsx
│   ├── App.jsx                # Main application component
│   ├── index.css              # Global styles
│   └── main.jsx               # React application entry point
├── eslint.config.js           # ESLint configuration
├── index.html                 # HTML entry point
├── package.json               # Dependencies and npm scripts
├── vite.config.js             # Vite configuration
└── README.md
```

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

Please keep components reusable, follow the existing folder structure, and place reusable UI in `src/components/` and reusable/static media in `src/assets/`.
