import React from 'react'
export default function Pagination({ currentPage, totalPages, onPageChange }){
  const visible = 5
  let start = Math.max(1, currentPage - Math.floor(visible/2))
  let end = Math.min(totalPages, start + visible -1)
  if(end - start + 1 < visible) start = Math.max(1, end - visible + 1)
  const pages = []
  for(let i=start;i<=end;i++) pages.push(i)
  return (
    <div className="flex items-center justify-center gap-2">
      <button onClick={()=>onPageChange(1)} disabled={currentPage===1} className="px-3 py-1 bg-gray-700 rounded">First</button>
      <button onClick={()=>onPageChange(currentPage-1)} disabled={currentPage===1} className="px-3 py-1 bg-gray-700 rounded">Prev</button>
      {pages.map(p=> <button key={p} onClick={()=>onPageChange(p)} className={`px-3 py-1 rounded ${p===currentPage?'bg-blue-600':'bg-gray-700'}`}>{p}</button>)}
      <button onClick={()=>onPageChange(currentPage+1)} disabled={currentPage===totalPages} className="px-3 py-1 bg-gray-700 rounded">Next</button>
      <button onClick={()=>onPageChange(totalPages)} disabled={currentPage===totalPages} className="px-3 py-1 bg-gray-700 rounded">Last</button>
    </div>
  )
}