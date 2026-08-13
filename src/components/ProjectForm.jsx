import React, { useState } from 'react'

// Controlled form to add a new project. onAdd receives the new project object.
export default function ProjectForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [url, setUrl] = useState('')
  const [tags, setTags] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    const project = {
      title: title.trim(),
      description: description.trim(),
      url: url.trim() || '#',
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    }
    onAdd(project)
    setTitle('')
    setDescription('')
    setUrl('')
    setTags('')
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>Add Project</h2>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>

      <label>
        Description
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>

      <label>
        URL
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" />
      </label>

      <label>
        Tags (comma separated)
        <input value={tags} onChange={(e) => setTags(e.target.value)} />
      </label>

      <button type="submit" className="primary">Add Project</button>
    </form>
  )
}
