import axios from 'axios'
import MoviesGallery, { type MovieSummary } from './MoviesGallery'

const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY

const POPULAR_IDS = [
  'tt1375666', // Inception
  'tt0468569', // The Dark Knight
  'tt0816692', // Interstellar
  'tt4154796', // Avengers: Endgame
  'tt0110912', // Pulp Fiction
  'tt0133093', // The Matrix
  'tt0944947', // Game of Thrones
  'tt4574334', // Stranger Things
]

async function getPopularMovies(): Promise<MovieSummary[]> {
  const requests = POPULAR_IDS.map((id) =>
    axios
      .get(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${id}`)
      .then((r) => r.data)
  )
  const results = await Promise.all(requests)
  return results.map(({ Title, Year, imdbID, Type, Poster }) => ({
    Title,
    Year,
    imdbID,
    Type,
    Poster,
  }))
}

export default async function MoviesPage() {
  const popular = await getPopularMovies()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-500 to-purple-500 drop-shadow-lg">
            🎬 CineApp
          </h1>
          <p className="text-purple-200 mt-3 text-lg">
            Galería de películas y series · SSR + CSR con OMDb
          </p>
        </header>

        <MoviesGallery initialMovies={popular} />
      </div>
    </div>
  )
}
