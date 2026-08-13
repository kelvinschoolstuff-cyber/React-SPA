import { useEffect, useState } from 'react'
import './App.css'
import ProjectList from './components/ProjectList'
import ProjectForm from './components/ProjectForm'
import SearchBar from './components/SearchBar'

// Sample initial projects to demonstrate the layout
const initialProjects = [
  {
    id: 1,
    title: 'Portfolio Site',
    description: 'A responsive personal portfolio built with React and Vite.',
    url: 'https://example.com',
    tags: ['react', 'css'],
  },
  {
    id: 2,
    title: 'Task Manager',
    description: 'A simple task manager app with localStorage persistence.',
    url: 'https://example.com/tasks',
    tags: ['vanilla', 'localStorage'],
  },
]

function App() {
  const [projects, setProjects] = useState(() => {
    try {
      const raw = localStorage.getItem('projects')
      return raw ? JSON.parse(raw) : initialProjects
    } catch {
      return initialProjects
    }
  })

  const [query, setQuery] = useState('')

  // Persist projects to localStorage when they change
  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects))
  }, [projects])

  // Add a new project (id generated simply)
  function addProject(project) {
    setProjects((prev) => [{ ...project, id: Date.now() }, ...prev])
  }

  // Filter projects by title, description or tags
  const filtered = projects.filter((p) => {
    const text = `${p.title} ${p.description} ${p.tags?.join(' ')}`.toLowerCase()
    return text.includes(query.trim().toLowerCase())
  })

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>My <span className="word-project">Projects</span></h1>
        <p className="subtitle">A showcase of personal projects — add and search below.</p>
      </header>

      <main className="container">
        <aside className="sidebar">
          <ProjectForm onAdd={addProject} />
        </aside>

        <section className="content">
          <SearchBar query={query} onChange={setQuery} />
          <ProjectList projects={filtered} />
        </section>
      </main>
    </div>
  )
}

export default App
