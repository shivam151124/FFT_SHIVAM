# Daybook

Daybook is a clean, responsive task manager built with React and Vite. It helps you create, organize, search, edit, and complete everyday tasks while keeping your data in the browser.

## Features

- Add tasks with a title, optional description, and priority
- Edit or delete existing tasks
- Mark tasks as completed or pending
- Filter tasks by all, in-progress, or completed
- Search tasks by title or description
- View task totals and progress summaries
- Automatically save tasks in browser `localStorage`
- Responsive layout for desktop, tablet, and mobile
- Accessible controls, labels, dialog behavior, and reduced-motion support

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES Modules)
- CSS
- ESLint

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal, usually `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The optimized output is generated in the `dist` directory.

### Preview the Production Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## Data Storage

Tasks are stored locally in the browser under the `task-manager-tasks` key in `localStorage`. Data remains available after a page refresh on the same browser and origin.

Clearing browser site data removes saved tasks. Task data is not synchronized between devices or browsers.

## Project Structure

```text
task/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── assets/
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Development Notes

- The app uses React state and browser `localStorage`; no backend is required.
- Task IDs are generated with `crypto.randomUUID()`.
- Task records are validated when loaded from storage.
- The interface uses a responsive CSS grid and mobile-specific layouts.
