'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY

interface MovieDetail {
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  Language: string
  Country: string
  Awards: string
  Poster: string
  Ratings: Array<{ Source: string; Value: string }>
  imdbRating: string
  imdbVotes: string
  Type: string
  BoxOffice?: string
  Production?: string
}

interface Props {
  imdbID: string
  onClose: () => void
}

export default function MovieModal({ imdbID, onClose }: Props) {
  const [detail, setDetail] = useState<MovieDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true)
      const { data } = await axios.get(
        `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${imdbID}&plot=full`
      )
      setDetail(data)
      setLoading(false)
    }
    fetchDetail()
  }, [imdbID])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 z-10 bg-pink-500 hover:bg-pink-600 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold shadow-lg transition"
        >
          ✕
        </button>

        {loading || !detail ? (
          <div className="p-20 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-pink-500 mx-auto" />
            <p className="text-purple-200 mt-4">Cargando detalles...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-[280px_1fr] gap-6 p-6">
            <div>
              {detail.Poster && detail.Poster !== 'N/A' ? (
                <img
                  src={detail.Poster}
                  alt={detail.Title}
                  className="w-full rounded-2xl shadow-2xl"
                />
              ) : (
                <div className="aspect-[2/3] bg-slate-800 rounded-2xl flex items-center justify-center text-7xl">
                  🎞️
                </div>
              )}
              {detail.Ratings && detail.Ratings.length > 0 && (
                <div className="mt-4 space-y-2">
                  {detail.Ratings.map((r) => (
                    <div
                      key={r.Source}
                      className="bg-white/5 rounded-lg px-3 py-2 border border-white/10"
                    >
                      <p className="text-xs text-purple-300">{r.Source}</p>
                      <p className="text-white font-bold">{r.Value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="text-white pr-8">
              <span className="bg-pink-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {detail.Type}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
                {detail.Title}
              </h2>
              <p className="text-purple-300 mt-1">
                {detail.Year} · {detail.Rated} · {detail.Runtime}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {detail.Genre?.split(', ').map((g) => (
                  <span
                    key={g}
                    className="bg-purple-500/30 border border-purple-400/40 px-3 py-1 rounded-full text-sm"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-purple-100 leading-relaxed">
                {detail.Plot}
              </p>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-purple-300 font-semibold">Director</dt>
                  <dd>{detail.Director}</dd>
                </div>
                <div>
                  <dt className="text-purple-300 font-semibold">Guionista</dt>
                  <dd>{detail.Writer}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-purple-300 font-semibold">Reparto</dt>
                  <dd>{detail.Actors}</dd>
                </div>
                <div>
                  <dt className="text-purple-300 font-semibold">Idioma</dt>
                  <dd>{detail.Language}</dd>
                </div>
                <div>
                  <dt className="text-purple-300 font-semibold">País</dt>
                  <dd>{detail.Country}</dd>
                </div>
                <div>
                  <dt className="text-purple-300 font-semibold">Estreno</dt>
                  <dd>{detail.Released}</dd>
                </div>
                <div>
                  <dt className="text-purple-300 font-semibold">IMDb</dt>
                  <dd>
                    ⭐ {detail.imdbRating} ({detail.imdbVotes} votos)
                  </dd>
                </div>
                {detail.Awards && detail.Awards !== 'N/A' && (
                  <div className="sm:col-span-2">
                    <dt className="text-purple-300 font-semibold">Premios</dt>
                    <dd>🏆 {detail.Awards}</dd>
                  </div>
                )}
                {detail.BoxOffice && detail.BoxOffice !== 'N/A' && (
                  <div>
                    <dt className="text-purple-300 font-semibold">Taquilla</dt>
                    <dd>{detail.BoxOffice}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
