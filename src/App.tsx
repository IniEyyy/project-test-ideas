import { useCallback, useEffect, useState } from 'react'
import Banner from './components/Banner'
import Controls from './components/Controls'
import Header from './components/Header'
import IdeaCard from './components/IdeaCard'
import Pagination from './components/Pagination'
import { fetchIdeas } from './api'
import { readState, writeState } from './state'
import type { Idea, IdeaMeta, ListState } from './types'
import './App.css'

export default function App() {
  const [state, setState] = useState<ListState>(() => readState(window.location.search))
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [meta, setMeta] = useState<IdeaMeta | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const onPop = () => setState(readState(window.location.search))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    fetchIdeas(state, controller.signal)
      .then((res) => {
        setIdeas(res.data)
        setMeta(res.meta)
        setLoading(false)
      })
      .catch((err: Error) => {
        if (err.name === 'AbortError') return
        setError(err.message)
        setLoading(false)
      })
    return () => controller.abort()
  }, [state, reloadKey])

  const update = useCallback(
    (patch: Partial<ListState>) => {
      const next = { ...state, ...patch }
      writeState(next)
      setState(next)
    },
    [state],
  )

  useEffect(() => {
    if (meta && meta.last_page > 0 && state.page > meta.last_page) {
      update({ page: meta.last_page })
    }
  }, [meta, state.page, update])

  const goToPage = (page: number) => {
    update({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showSkeleton = loading && ideas.length === 0
  const skeletonCount = Math.min(state.size, 12)

  return (
    <div className="app">
      <Header />
      <Banner />
      <main className="content">
        <Controls state={state} onChange={update} disabled={showSkeleton} />

        {error ? (
          <div className="status status--error" role="alert">
            <p>Gagal memuat data: {error}</p>
            <button type="button" onClick={() => setReloadKey((k) => k + 1)}>
              Coba lagi
            </button>
          </div>
        ) : (
          <>
            <section
              className="grid"
              aria-busy={loading}
              style={{ opacity: loading && ideas.length > 0 ? 0.6 : 1 }}
            >
              {ideas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
              ))}
              {showSkeleton &&
                Array.from({ length: skeletonCount }).map((_, i) => (
                  <div key={`skeleton-${i}`} className="card card--skeleton" aria-hidden="true">
                    <div className="card__thumb skeleton" />
                    <div className="skeleton skeleton--line" />
                    <div className="skeleton skeleton--line skeleton--short" />
                  </div>
                ))}
            </section>
            {meta && !loading && <Pagination meta={meta} onPage={goToPage} />}
          </>
        )}
      </main>
      <footer className="site-footer">Suitmedia Ideas. Latihan tes frontend.</footer>
    </div>
  )
}
