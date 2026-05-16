'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import MovieModal from './MovieModal'
import { FaSearch } from 'react-icons/fa'

interface Movie {
  imdbID: string
  Title: string
  Poster: string
  Year: string
  Type: string
}

export default function SearchMovies() {

  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [selectedMovie, setSelectedMovie] = useState<any>(null)

  useEffect(() => {

    if(search.length < 2) return

    const fetchMovies = async () => {

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=89cc1cd7&s=${search}`
      )

      setMovies(response.data.Search || [])
    }

    fetchMovies()

  }, [search])

  const openMovie = async (id:string) => {

    const response = await axios.get(
      `https://www.omdbapi.com/?apikey=89cc1cd7&i=${id}`
    )

    setSelectedMovie(response.data)
  }

  return (

    <div>

      <div className="relative mb-10">

        <input
          type="text"
          placeholder="Buscar películas o series..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="w-full p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-lg text-white outline-none text-lg"
        />

        <FaSearch className="absolute right-5 top-6 text-gray-300" />

      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

        {movies.map((movie)=>(

          <div
            key={movie.imdbID}
            onClick={()=>openMovie(movie.imdbID)}
            className="cursor-pointer bg-white/10 rounded-2xl overflow-hidden hover:scale-105 transition duration-300 shadow-2xl"
          >

            <img
              src={
                movie.Poster !== 'N/A'
                  ? movie.Poster
                  : 'https://via.placeholder.com/300x450?text=No+Image'
              }
              alt={movie.Title}
              className="w-full h-[350px] object-cover"
            />

            <div className="p-4">

              <h3 className="font-bold line-clamp-1">
                {movie.Title}
              </h3>

              <div className="flex justify-between text-sm text-gray-300 mt-2">

                <span>{movie.Year}</span>

                <span>{movie.Type}</span>

              </div>

            </div>

          </div>

        ))}

      </div>

      {
        selectedMovie && (
          <MovieModal
            movie={selectedMovie}
            onClose={()=>setSelectedMovie(null)}
          />
        )
      }

    </div>
  )
}