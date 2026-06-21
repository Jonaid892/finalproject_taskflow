# TaskFlow

A beginner-friendly task manager built with React, Vite, and React Router.

## Features
- Add, complete, and delete tasks with priority levels
- Filter tasks (All / Active / Completed)
- Dashboard with live stats (Home page)
- Dark / light theme toggle (Context API)
- Tasks persist in localStorage (custom hook)
- Client-side routing across 3 pages with a 404 fallback

## Tech Stack
- React 18
- React Router v6
- Vite
- Plain CSS (CSS variables for theming)

## Getting Started Locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── main.jsx              # Entry point, wraps app in BrowserRouter
├── App.jsx                # Route definitions
├── index.css              # Global styles + theme variables
├── context/
│   └── ThemeContext.jsx   # Dark/light mode via Context API
├── hooks/
│   └── useLocalStorage.js # Custom hook for persistence
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── TaskForm.jsx
│   ├── TaskItem.jsx
│   ├── TaskList.jsx
│   └── StatsCard.jsx
└── pages/
    ├── Home.jsx
    ├── Tasks.jsx
    ├── About.jsx
    └── NotFound.jsx
```
