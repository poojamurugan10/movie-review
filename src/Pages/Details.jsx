import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { API_KEY, BASE_URL, IMAGE_BASE_URL } from '../config'

export default function Details(){
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    setLoading(true)
    fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US&append_to_response=credits,videos`)
      .then(r=>r.json()).then(d=>{ setMovie(d); setLoading(false) }).catch(()=>setLoading(false))
  },[id])

  if(loading) return <div className="p-4 text-white">Loading...</div>
  if(!movie) return <div className="p-4 text-white">No data</div>

  const trailer = (movie.videos?.results||[]).find(v=>v.type==='Trailer' && v.site==='YouTube')

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-6">
        <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} className="w-full md:w-64 rounded" />
        <div>
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-gray-400 mt-2">{movie.release_date} • {movie.runtime} min</p>
          <p className="mt-4 text-gray-200">{movie.overview}</p>

          <div className="mt-4">
            <h3 className="font-semibold">Cast</h3>
            <div className="flex gap-2 mt-2 flex-wrap">
              {(movie.credits?.cast||[]).slice(0,8).map(c=> (
                <div key={c.cast_id} className="text-sm text-gray-300">{c.name} as {c.character}</div>
              ))}
            </div>
          </div>

          {trailer && (
            <div className="mt-6">
              <h3 className="font-semibold">Trailer</h3>
              <iframe title="trailer" className="w-full h-64 mt-2" src={`https://www.youtube.com/embed/${trailer.key}`} />
            </div>
          )}

          <Link to="/" className="inline-block mt-6 px-4 py-2 bg-gray-700 rounded">Back</Link>
        </div>
      </div>
    </div>
  )
}