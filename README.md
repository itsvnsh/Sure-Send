# Sure Send

AI-powered job application email automation platform.

SureSend helps students and fresh graduates generate personalised
job application emails using their resumes and send approved emails
through a reliable background processing system.

## Core Features

- Resume-based email generation
- AI-powered email personalisation
- User approval before sending
- Background email processing
- Retry and failure recovery
- Application tracking

## Frontend Highlights

- **Light & Dark Modes**: Textured ivory/cyan-blue light theme and midnight-navy dark theme persisted in `localStorage`.
- **Interactive Hero**: Pinned note card with pull/push pin animation, rotating developer motivations, and an interactive preview card.
- **Flight Transitions**: Blurred coiled-path paper-plane animation with Web Audio sound on Get Started, Login/Sign Up, and Email Send.
- **Winter Canvas Effects**: Physics-based snowfall with bottom drift accumulation, button snow-bursts, a Settings toggle, and a draggable snowman (cute in light mode, evil-cute in dark mode) that breaks on high drops.
- **Pages**: Home, Auth (Login / Sign Up), Dashboard, AI Draft, About Me (with inline pencil editing), Drafts, Settings, and Help.

## Tech Stack

- **Frontend**: React 19, Vite 7, Tailwind CSS v4, React Router v7
- **Backend (Planned)**: Python FastAPI, PostgreSQL, JWT Authentication, Google Gemini API, Gmail API

## Running the Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

To create a production build:

```bash
cd frontend
npm run build
```

## Project Status

Frontend UI prototype complete; backend integration under development.

## Author

Vansh Chowdhury
