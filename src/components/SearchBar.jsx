import React from 'react'

export default function SearchBar({ query, onChange }) {
  return (
    <div className="searchbar">
      <input
        placeholder="Search projects..."
        value={query}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
