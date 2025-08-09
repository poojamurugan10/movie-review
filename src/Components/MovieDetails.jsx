// src/pages/Details.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_KEY, BASE_URL, IMAGE_BASE_URL } from "../config";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <div className="text-white p-4">Loading...</div>;

  return (
    <div className="p-4 bg-gray-900 min-h-screen text-white">
      <div className="flex flex-col md:flex-row">
        <img
          src={`${IMAGE_BASE_URL}${movie.poster_path}`}
          alt={movie.title}
          className="w-64 rounded-lg"
        />
        <div className="md:ml-6 mt-4 md:mt-0">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="mt-2 text-gray-400">{movie.overview}</p>
          <p className="mt-2">⭐ {movie.vote_average} / 10</p>
          <p className="mt-1">📅 Release: {movie.release_date}</p>
        </div>
      </div>
    </div>
  );
}

export default Details;
