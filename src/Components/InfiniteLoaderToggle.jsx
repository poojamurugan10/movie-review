import React from 'react'
export default function InfiniteLoaderToggle({ enabled, onToggle }){
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={enabled} onChange={e=>onToggle(e.target.checked)} /> Infinite Scroll
    </label>
  )
}
