import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ProjectForm from '../components/ProjectForm'

describe('ProjectForm', () => {
  it('submits data and clears form', () => {
    const onAdd = vi.fn()
    render(<ProjectForm onAdd={onAdd} />)

    const title = screen.getByLabelText(/Title/i)
    const desc = screen.getByLabelText(/Description/i)
    const url = screen.getByLabelText(/URL/i)
    const tags = screen.getByLabelText(/Tags/i)
    const button = screen.getByRole('button', { name: /add project/i })

    fireEvent.change(title, { target: { value: 'Test Project' } })
    fireEvent.change(desc, { target: { value: 'A demo' } })
    fireEvent.change(url, { target: { value: 'https://x.example' } })
    fireEvent.change(tags, { target: { value: 'react,js' } })
    fireEvent.click(button)

    expect(onAdd).toHaveBeenCalledTimes(1)
    const calledWith = onAdd.mock.calls[0][0]
    expect(calledWith.title).toBe('Test Project')
    expect(calledWith.tags).toEqual(['react', 'js'])

    // form cleared
    expect(title.value).toBe('')
  })
})
