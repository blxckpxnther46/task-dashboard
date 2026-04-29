# TaskDash

A modern, responsive task management dashboard built with React, Vite, and Tailwind CSS. Supports full CRUD operations, dark/light theme toggling, persistent storage, and real-time filtering — all without a backend.

---

## Live Deployment 

[View TaskDash](https://taskdashx.vercel.app/)  
The app is live and deployed on Vercel.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
  - [Global State with React Context](#global-state-with-react-context)
  - [Dark Mode](#dark-mode)
  - [CRUD Operations](#crud-operations)
  - [Persistence with localStorage](#persistence-with-localstorage)
  - [Routing](#routing)
- [Pages & Components](#pages--components)
- [Scripts](#scripts)

---

## Overview

TaskDash is a single-page application (SPA) that lets you create, read, update, and delete tasks. It stores everything in the browser's `localStorage` so your tasks and theme preference survive page refreshes — no server required.

The UI uses an amber + slate design language with full dark mode support. Actions like editing and deleting are accessible both inline on the task card (hover to reveal) and on each task's dedicated detail page.

---

## Features

- **Full CRUD** — Create, edit, delete, and toggle tasks as complete/pending
- **Dark / Light Mode** — Persisted toggle, respects system preference on first visit
- **Search** — Live filtering by task title
- **Filter Tabs** — View All, Pending, or Done tasks
- **Progress Bar** — Visual indicator of overall completion percentage
- **Persistent State** — Tasks and theme saved to `localStorage`
- **Keyboard Accessible** — Enter to save in modal, Escape to close, focus rings on all interactive elements
- **Responsive** — Mobile-first grid layout that adapts from 1 to 3 columns

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI library |
| [Vite](https://vitejs.dev/) | Build tool and dev server |
| [React Router v7](https://reactrouter.com/) | Client-side routing |
| [Tailwind CSS v3](https://tailwindcss.com/) | Utility-first styling |
| [PostCSS](https://postcss.org/) | CSS processing |

---

## Project Structure

```
task-dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Top nav with dark mode toggle
│   │   ├── TaskCard.jsx      # Individual task card with inline actions
│   │   └── TaskModal.jsx     # Shared modal for create and edit
│   ├── pages/
│   │   ├── Home.jsx          # Landing page with live stats
│   │   ├── Tasks.jsx         # Main task list with search and filters
│   │   └── TaskDetail.jsx    # Single task view with full actions
│   ├── App.jsx               # Root — context providers, routing, CRUD logic
│   ├── main.jsx              # React entry point
│   └── index.css             # Tailwind directives and global styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/task-dashboard.git
cd task-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder. Preview the production build locally:

```bash
npm run preview
```

---

## How It Works

### Global State with React Context

Two React Contexts are defined and exported from `App.jsx`:

**`ThemeContext`** — provides `dark` (boolean) and `setDark` (setter). Any component can call `useTheme()` to read or change the theme.

**`TaskContext`** — provides `tasks` (array) and all CRUD functions: `addTask`, `updateTask`, `deleteTask`, `toggleTask`. Any component calls `useTaskContext()` to access them.

This avoids "prop drilling" — you never need to pass these values manually through intermediate components.

```jsx
// Consuming context anywhere in the tree
const { dark, setDark } = useTheme();
const { tasks, addTask, deleteTask } = useTaskContext();
```

### Dark Mode

Tailwind's `darkMode: "class"` strategy is used. This means `dark:` utility classes only activate when the `<html>` element has the class `dark` on it.

The flow on toggle:
1. User clicks the switch in the Navbar
2. `setDark` flips the boolean in context
3. A `useEffect` in `App.jsx` runs `document.documentElement.classList.toggle("dark", dark)`
4. All `dark:` classes in every component activate instantly
5. The preference is saved to `localStorage` so it persists on reload

On first visit, the app checks `localStorage` and falls back to `window.matchMedia("(prefers-color-scheme: dark)")` to match the user's OS setting.

### CRUD Operations

All four operations live in `App.jsx` as functions passed through `TaskContext`:

```js
// Create — generates a unique id from the current timestamp
const addTask = (task) => {
  const newTask = { ...task, id: Date.now(), userId: 1 };
  setTasks(prev => [newTask, ...prev]);
};

// Update — maps over the array and merges changes into the matching task
const updateTask = (id, updates) => {
  setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
};

// Delete — filters out the task with the matching id
const deleteTask = (id) => {
  setTasks(prev => prev.filter(t => t.id !== id));
};

// Toggle — flips the completed boolean for one task
const toggleTask = (id) => {
  setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
};
```

Create and Edit share a single `TaskModal` component. The modal detects its mode by checking whether a `task` prop was passed in (`!!task` = edit mode, no task = create mode). On open, a `useEffect` pre-fills the form fields from the task data or resets them to defaults.

### Persistence with localStorage

Two `useEffect` hooks in `App.jsx` keep the app state synced to `localStorage`:

```js
// Saves every time tasks change
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

// Saves every time the theme changes
useEffect(() => {
  localStorage.setItem("theme", dark ? "dark" : "light");
  document.documentElement.classList.toggle("dark", dark);
}, [dark]);
```

On initial render, `useState` reads from `localStorage` as its initial value:

```js
const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : SAMPLE_TASKS;
});
```

The function form of `useState` (lazy initializer) ensures the localStorage read only happens once — not on every re-render.

### Routing

React Router v7 handles navigation. Three routes are registered in `App.jsx`:

| Route | Component | Description |
|---|---|---|
| `/` | `Home` | Dashboard overview with stats |
| `/tasks` | `Tasks` | Full task list with CRUD |
| `/tasks/:id` | `TaskDetail` | Single task detail and actions |

`TaskDetail` uses `useParams()` to extract the `id` from the URL, then finds the matching task with `tasks.find()`. If the task doesn't exist (deleted or bad URL), it renders a "not found" state instead of crashing.

Programmatic navigation (after deleting a task on the detail page) uses `useNavigate()`:

```js
const navigate = useNavigate();
deleteTask(task.id);
navigate("/tasks");
```

---

## Pages & Components

### `Home.jsx`
Landing page. Reads tasks from context to compute and display total, completed, and pending counts alongside a live progress bar. Links to the Tasks page.

### `Tasks.jsx`
Main task management page. Manages local state for the active filter tab, search query, and modal open/close. Derives the filtered task list from these on every render — no redundant state. Renders the stats grid, progress bar, search input, filter tabs, and the task grid.

### `TaskDetail.jsx`
Detail view for a single task. Reads the task by URL param. Provides buttons to toggle completion, open the edit modal, and delete. On delete, navigates back to `/tasks`.

### `Navbar.jsx`
Sticky top navigation. Highlights the active route using `useLocation()`. Contains the dark mode toggle switch.

### `TaskCard.jsx`
Renders a single task in the grid. Hover reveals edit and delete icon buttons. Clicks on the title link navigate to the detail page. `e.stopPropagation()` on action buttons prevents the link navigation from also firing. Connects directly to `toggleTask` and `deleteTask` from context.

### `TaskModal.jsx`
Reusable modal for creating and editing tasks. Detects mode from the presence of a `task` prop. Backdrop click closes the modal (checked via `e.target === e.currentTarget`). Supports keyboard shortcuts: Enter to save, Escape to close.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server at port 5173 |
| `npm run build` | Build optimised production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across all source files |