import React from 'react'

export default function ProjectCard({ project }) {
  const { title, description, url, tags = [] } = project

  return (
    <article className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>
      <div className="card-tags">
        {tags.map((t, i) => (
          <span className="tag" key={i}>{t}</span>
        ))}
      </div>
      <div className="card-actions">
        <a className="button" href={url} target="_blank" rel="noreferrer">View</a>
      </div>
    </article>
  )
}
