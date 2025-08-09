import React from 'react'
import MovieCard from './MovieCard'

export default function MovieList({ movies = [], onRate, ratings = {} }){
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {movies.map(m=> <MovieCard key={m.id} movie={m} onRate={onRate} userRating={ratings[m.id]||0} />)}
    </div>
  )
}