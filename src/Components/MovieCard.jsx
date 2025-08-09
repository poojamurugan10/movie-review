import React from 'react'
import { Link } from 'react-router-dom'
import { IMAGE_BASE_URL } from '../config'

function StarRating({ value=0 }){
  return <div className="text-yellow-400">{Array.from({length:5}).map((_,i)=>(<span key={i}>{i<Math.round(value)?'★':'☆'}</span>))}</div>
}

export default function MovieCard({ movie, onRate, userRating }){
  return (
    <div className="bg-gray-800 rounded overflow-hidden shadow">
      <Link to={`/movie/${movie.id}`}>
        <img src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'} alt={movie.title} className="w-full h-72 object-cover" />
      </Link>
      <div className="p-3 text-white">
        <h3 className="font-semibold truncate">{movie.title}</h3>
        <p className="text-sm text-gray-400">{movie.release_date}</p>
        <div className="mt-2 flex items-center justify-between">
          <StarRating value={movie.vote_average} />
          <div className="text-sm">Your: {userRating || '—'}</div>
        </div>
        {/* simple inline rating buttons */}
        <div className="mt-2 flex gap-1">
          {[1,2,3,4,5].map(s=> (
            <button key={s} onClick={()=>onRate(movie.id, s)} className="px-2 py-1 bg-gray-700 rounded">{s}</button>
          ))}
        </div>
      </div>
    </div>
  )
}