'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import MovieCard from './MovieCard'
import MovieModal from './MovieModal'

const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY

export interface MovieSummary {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

interface Props {
  initialMovies: MovieSummary[]
}

export default function MoviesGallery({ initialMovies }: Props) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<MovieSummary[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) {
      setResults([])
      setError('')
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')

    const handle = setTimeout(async () => {
      try {
        const { data } = await axios.get(
          `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(trimmed)}`
        )
        if (data.Response === 'True') {
          setResults(data.Search)
        } else {
          setResults([])
          setError(data.Error || 'Sin resultados')
        }
      } catch {
        setError('Error al consultar OMDb')
      } finally {
        setLoading(false)
      }
    }, 350)

    return () => clearTimeout(handle)
  }, [query])

  return (
    <>
      {/* Search section (CSR) */}
      <section className="mb-12">
        <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 shadow-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <span className="text-blue-300 text-xs font-bold uppercase tracking-widest">
              CSR · Búsqueda en tiempo real
            </span>
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="🔎 Buscar película o serie (mín. 2 letras)..."
            className="w-full p-4 rounded-xl bg-white/95 text-gray-800 placeholder-gray-400 font-medium text-lg focus:outline-none focus:ring-4 focus:ring-pink-500/50"
          />
          <div className="min-h-[24px] mt-3">
            {loading && (
              <p className="text-pink-300 text-sm">🔄 Buscando en OMDb...</p>
            )}
            {error && !loading && (
              <p className="text-red-300 text-sm">⚠️ {error}</p>
            )}
          </div>
        </div>

        {results.length > 0 && (
          <div className="mt-6">
            <h2 className="text-2xl font-bold text-white mb-4">
              Resultados <span className="text-pink-400">({results.length})</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {results.map((m) => (
                <MovieCard
                  key={m.imdbID}
                  movie={m}
                  onClick={() => setSelectedId(m.imdbID)}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Popular section (SSR — datos vienen como props desde el servidor) */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-300 text-xs font-bold uppercase tracking-widest">
            SSR · Renderizado en el servidor
          </span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-6">🔥 Populares</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {initialMovies.map((m) => (
            <MovieCard
              key={m.imdbID}
              movie={m}
              onClick={() => setSelectedId(m.imdbID)}
            />
          ))}
        </div>
      </section>

      {/* Justificación */}
      <section className="mt-12 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 shadow-2xl">
        <h3 className="text-2xl font-bold text-white mb-4">
          📌 ¿Por qué SSR + CSR?
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-green-500/10 border border-green-400/30 rounded-xl p-4">
            <p className="text-green-300 font-bold mb-2">
              SSR · Lista de populares
            </p>
            <p className="text-green-100 leading-relaxed">
              El listado se renderiza en el servidor para mejor SEO (los
              buscadores indexan los títulos), un First Contentful Paint más
              rápido y porque son datos relativamente estáticos que no
              dependen de la interacción del usuario.
            </p>
          </div>
          <div className="bg-blue-500/10 border border-blue-400/30 rounded-xl p-4">
            <p className="text-blue-300 font-bold mb-2">
              CSR · Búsqueda + Modal de detalle
            </p>
            <p className="text-blue-100 leading-relaxed">
              La búsqueda es 100% interactiva: depende de lo que tipea el
              usuario y no necesita SEO. El modal con el detalle también
              necesita estado y eventos. Ambos viven en el cliente con{' '}
              <code className="bg-blue-900/40 px-1 rounded">useState</code> y{' '}
              <code className="bg-blue-900/40 px-1 rounded">useEffect</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedId && (
        <MovieModal imdbID={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </>
  )
}
