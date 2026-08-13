# Personal Projects Showcase

This repository is a simple React + Vite single-page application to showcase personal projects.

Features
- Landing page listing projects
- Add new projects via a form (dynamic)
- Search to filter projects by title/description/tags
- Responsive layout inspired by a provided mock-up
- Tests (Vitest + React Testing Library)

Getting started

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Run tests

```bash
npm test
```

Component tree

- `App.jsx` (state: projects, query)
	- `ProjectForm` (props: `onAdd`) - adds projects
	- `SearchBar` (props: `query`, `onChange`) - updates query
	- `ProjectList` (props: `projects`)
		- `ProjectCard` (props: `project`)

State & Props
- `App` keeps the `projects` array and `query` state. It passes `onAdd` to `ProjectForm`.
- `SearchBar` only receives the `query` value and `onChange` callback.
- `ProjectList` receives an already-filtered list of projects.

Notes & Limitations
- Projects are persisted to `localStorage` only in the browser.
- Tests use `vitest` (chosen for Vite compatibility) and React Testing Library.
- To push to GitHub, commit and push from your environment; the repo is ready to be published.

License: MIT
