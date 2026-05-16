import axios from 'axios'
import SearchMovies from './components/SearchMovies'

interface Movie {
  imdbID: string
  Title: string
  Poster: string
  Year: string
  Type: string
}

async function getMovies() {

  const response = await axios.get(
    'https://www.omdbapi.com/?apikey=89cc1cd7&s=marvel'
  )

  return response.data.Search as Movie[]
}

export default async function Home() {

  const movies = await getMovies()

  return (

    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">

          <h1 className="text-6xl font-extrabold bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
            🎬 MovieVerse
          </h1>

          <p className="text-gray-300 mt-4 text-lg">
            Galería moderna de películas y series con Next.js
          </p>

        </div>

        <SearchMovies />

        <h2 className="text-3xl font-bold mt-12 mb-6">
          ⭐ Películas Populares
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {movies.map((movie) => (

            <div
              key={movie.imdbID}
              className="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300 border border-white/10"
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

                <h3 className="font-bold text-lg line-clamp-1">
                  {movie.Title}
                </h3>

                <div className="flex justify-between mt-2 text-sm text-gray-300">

                  <span>{movie.Year}</span>

                  <span className="capitalize">
                    {movie.Type}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>

  )
}