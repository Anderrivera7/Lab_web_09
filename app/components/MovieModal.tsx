'use client'

import { FaTimes } from 'react-icons/fa'

export default function MovieModal({ movie, onClose }:any) {

  return (

    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-5">

      <div className="bg-gray-900 text-white max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl relative">

        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-2xl hover:text-red-500"
        >
          <FaTimes />
        </button>

        <div className="grid md:grid-cols-2 gap-6">

          <img
            src={
              movie.Poster !== 'N/A'
                ? movie.Poster
                : 'https://via.placeholder.com/300x450?text=No+Image'
            }
            alt={movie.Title}
            className="w-full h-full object-cover"
          />

          <div className="p-8">

            <h2 className="text-4xl font-bold mb-4">
              {movie.Title}
            </h2>

            <div className="space-y-3 text-gray-300">

              <p><strong>Año:</strong> {movie.Year}</p>

              <p><strong>Género:</strong> {movie.Genre}</p>

              <p><strong>Duración:</strong> {movie.Runtime}</p>

              <p><strong>Director:</strong> {movie.Director}</p>

              <p><strong>Actores:</strong> {movie.Actors}</p>

              <p><strong>IMDb:</strong> ⭐ {movie.imdbRating}</p>

            </div>

            <div className="mt-6 bg-white/10 p-4 rounded-xl">

              <p>{movie.Plot}</p>

            </div>

          </div>

        </div>

      </div>

    </div>

  )
}