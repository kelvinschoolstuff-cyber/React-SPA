import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProjectList from '../components/ProjectList'

describe('ProjectList', () => {
  it('renders empty message', () => {
    render(<ProjectList projects={[]} />)
    expect(screen.getByText(/No projects found/i)).toBeTruthy()
  })

  it('renders project cards', () => {
    const projects = [
      { id: 1, title: 'A', description: 'd', url: '#', tags: [] },
      { id: 2, title: 'B', description: 'd2', url: '#', tags: [] },
    ]
    render(<ProjectList projects={projects} />)
    expect(screen.getByText('A')).toBeTruthy()
    expect(screen.getByText('B')).toBeTruthy()
  })
})
