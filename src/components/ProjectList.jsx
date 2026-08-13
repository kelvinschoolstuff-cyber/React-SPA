import React from 'react'
import ProjectCard from './ProjectCard'

export default function ProjectList({ projects }) {
  if (!projects.length) {
    return <div className="empty">No projects found. Add one using the form.</div>
  }

  return (
    <div className="projects-grid">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  )
}
