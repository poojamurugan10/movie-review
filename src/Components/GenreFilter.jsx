import React from 'react'
export default function GenreFilter({ genres = [], selected, onChange }){
  return (
    <select value={selected} onChange={e=>onChange(e.target.value)} className="px-2 py-1 rounded bg-gray-800">
      <option value="">All genres</option>
      {genres.map(g=> <option key={g.id} value={g.id}>{g.name}</option>)}
    </select>
  )
}