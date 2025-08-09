import React, { useEffect, useState, useRef, useCallback } from 'react'
import SearchBar from '../Components/SearchBar'
import MovieList from '../Components/MovieList'
import GenreFilter from '../Components/GenreFilter'
import Pagination from '../Components/Pagination'
import InfiniteLoaderToggle from '../Components/InfiniteLoaderToggle'
import { API_KEY, BASE_URL } from '../config'

const RATINGS_KEY = 'movie_reviews_ratings_v1'
function loadRatings(){ try{ return JSON.parse(localStorage.getItem(RATINGS_KEY) || '{}') }catch(e){ return {} } }
function saveRatings(obj){ localStorage.setItem(RATINGS_KEY, JSON.stringify(obj)) }

export default function Home(){
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('')
  const [year, setYear] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [infinite, setInfinite] = useState(false)
  const [ratings, setRatings] = useState(()=>loadRatings())

  const observerRef = useRef(null)
  const sentinelRef = useRef(null)

  useEffect(()=>{
    // fetch genres once
    fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`)
      .then(r=>r.json()).then(d=>{ if(d.genres) setGenres(d.genres) })
      .catch(()=>{})
  },[])

  const buildEndpoint = useCallback((q,p)=>{
    const pg = p || 1
    if(q){
      return `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(q)}&page=${pg}`
    }
    // when no query, get discover so we can apply genre/year filters
    let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&sort_by=popularity.desc&page=${pg}`
    if(selectedGenre) url += `&with_genres=${selectedGenre}`
    if(year) url += `&primary_release_year=${year}`
    return url
  },[selectedGenre, year])

  const fetchMovies = useCallback(async (reset=false) => {
    if(reset){ setPage(1); setMovies([]) }
    const p = reset ? 1 : page
    const endpoint = buildEndpoint(query, p)
    setLoading(true); setError('')
    try{
      const res = await fetch(endpoint)
      const data = await res.json()
      if(data.results){
        setTotalPages(data.total_pages || 1)
        if(reset) setMovies(data.results)
        else setMovies(prev => {
          // avoid duplicates on infinite scroll
          const ids = new Set(prev.map(m=>m.id))
          const next = data.results.filter(r=>!ids.has(r.id))
          return [...prev, ...next]
        })
      } else {
        setError(data.status_message || 'No results')
        if(reset) setMovies([])
      }
    }catch(err){ setError('Network error') }
    finally{ setLoading(false) }
  },[buildEndpoint, page, query])

  // initial + query/filters
  useEffect(()=>{ fetchMovies(true) }, [query, selectedGenre, year, fetchMovies])

  // observe sentinel for infinite scroll
  useEffect(()=>{
    if(!infinite) return
    if(observerRef.current) observerRef.current.disconnect()
    observerRef.current = new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting && !loading && page < totalPages){
        setPage(p=>p+1)
      }
    },{rootMargin: '200px'})
    if(sentinelRef.current) observerRef.current.observe(sentinelRef.current)
    return ()=> observerRef.current && observerRef.current.disconnect()
  },[infinite, loading, page, totalPages])

  // when page changes (infinite or pagination), fetch page
  useEffect(()=>{ if(page>1) fetchMovies() }, [page, fetchMovies])

  function handleRate(id, r){ const next = {...ratings, [id]: r}; setRatings(next); saveRatings(next) }

  function handleSearch(q){ setQuery(q); setPage(1) }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <header className="max-w-6xl mx-auto mb-6">
        <h1 className="text-3xl font-bold">Movie Explorer</h1>
        <p className="text-sm text-gray-400">Search, filter, paginate or use infinite scroll. Ratings are saved locally.</p>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="flex gap-4 flex-col md:flex-row md:items-center md:justify-between mb-4">
          <div className="flex-1"><SearchBar onSearch={handleSearch} /></div>
          <div className="flex items-center gap-3">
            <GenreFilter genres={genres} selected={selectedGenre} onChange={setSelectedGenre} />
            <input value={year} onChange={e=>setYear(e.target.value)} placeholder="Year (e.g. 1994)" className="px-2 py-1 rounded bg-gray-800" />
            <InfiniteLoaderToggle enabled={infinite} onToggle={setInfinite} />
          </div>
        </div>

        <MovieList movies={movies} onRate={handleRate} ratings={ratings} />

        {loading && <div className="text-center py-4">Loading...</div>}
        {error && <div className="text-red-400 py-2">{error}</div>}

        {/* pagination controls only when not using infinite */}
        {!infinite && (
          <div className="mt-6"><Pagination currentPage={page} totalPages={totalPages} onPageChange={p=>{ setPage(p); window.scrollTo({top:0,behavior:'smooth'}) }} /></div>
        )}

        {/* sentinel for infinite scroll */}
        {infinite && <div ref={sentinelRef} className="h-12" />}
      </main>

    </div>
  )
}