import type { MovieSummary } from './MoviesGallery'

interface Props {
  movie: MovieSummary
  onClick: () => void
}

export default function MovieCard({ movie, onClick }: Props) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  return (
    <button
      onClick={onClick}
      className="group relative bg-white/5 hover:bg-white/10 backdrop-blur rounded-2xl overflow-hidden border border-white/10 hover:border-pink-400/60 shadow-xl hover:shadow-pink-500/30 transition-all duration-300 hover:scale-[1.03] text-left"
    >
      <div className="aspect-[2/3] bg-slate-800 relative overflow-hidden">
        {hasPoster ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            🎞️
          </div>
        )}
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur px-2 py-1 rounded-md text-xs font-bold uppercase text-white tracking-wider">
          {movie.Type}
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-white font-bold line-clamp-2 group-hover:text-pink-300 transition">
          {movie.Title}
        </h3>
        <p className="text-purple-300 text-sm mt-1">{movie.Year}</p>
      </div>
    </button>
  )
}
