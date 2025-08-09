import React, { useState } from 'react'
import PropTypes from 'prop-types'

export default function SearchBar({ onSearch }){
  const [term, setTerm] = useState('')
  function submit(e){ e.preventDefault(); onSearch(term) }
  return (
    <form onSubmit={submit} className="flex gap-2">
      <input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Search movies..." className="flex-1 px-3 py-2 rounded bg-gray-800" />
      <button type="submit" className="px-3 py-2 bg-blue-600 rounded">Search</button>
    </form>
  )
}
SearchBar.propTypes = { onSearch: PropTypes.func }
