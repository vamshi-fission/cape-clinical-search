import { ArrowRight, FileText, Lightbulb, Search, Sparkles, WandSparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  instantSuggestions,
  recentSearches,
  suggestedQueries,
} from '../data/mock'
import { resolveSearchView } from '../lib/search'

export function SearchHome() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [fuzzy, setFuzzy] = useState(true)
  const [history, setHistory] = useState(recentSearches)

  const suggestions = useMemo(() => {
    if (!query.trim()) return instantSuggestions
    return instantSuggestions.filter((item) =>
      item.query.toLowerCase().includes(query.trim().toLowerCase()),
    )
  }, [query])

  function runSearch(nextQuery: string) {
    const view = resolveSearchView(nextQuery)
    const encoded = encodeURIComponent(nextQuery)
    if (view === 'files') navigate(`/files?q=${encoded}`)
    else if (view === 'similar') navigate(`/similar?q=${encoded}`)
    else if (view === 'empty') navigate(`/empty?q=${encoded}`)
    else if (view === 'filters') navigate(`/filters?q=${encoded}`)
    else navigate(`/results?q=${encoded}`)
  }

  return (
    <div className="page">
      <div className="hero">
        <div className="eyebrow">
          <Sparkles size={14} />
          AI-Powered Semantic & Fuzzy Search
        </div>
        <h1>Search clinical projects, analyses, and indexed files</h1>
        <p>
          Query across project metadata, folder hierarchies, NONMEM® scripts, and study
          reports using natural language or partial keywords.
        </p>
      </div>

      <div className="search-panel">
        <form
          className="search-row"
          onSubmit={(event) => {
            event.preventDefault()
            runSearch(query || 'Find projects related to Oncology population PK analysis')
          }}
        >
          <Sparkles size={16} color="#1b4f8a" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask a question or enter a project ID, filename, or therapeutic area..."
          />
          <button
            type="button"
            className={`fuzzy-toggle ${fuzzy ? 'on' : ''}`}
            onClick={() => setFuzzy((value) => !value)}
          >
            Fuzzy {fuzzy ? 'On' : 'Off'}
          </button>
          <button className="primary-btn" type="submit">
            <Search size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            Search CAPE
          </button>
        </form>

        <div className="suggest-head">
          <span>INSTANT SUGGESTIONS & FUZZY MATCHES</span>
          <button className="link-btn" type="button" onClick={() => navigate('/filters')}>
            Open Advanced Filters
          </button>
        </div>

        {suggestions.map((item) => (
          <button
            key={item.query}
            className="suggest-item"
            type="button"
            onClick={() => runSearch(item.query)}
          >
            <span className="suggest-left">
              {item.icon === 'file' ? (
                <FileText size={16} />
              ) : item.icon === 'similar' ? (
                <Sparkles size={16} color="#7c5cbf" />
              ) : (
                <WandSparkles size={16} color="#1b4f8a" />
              )}
              <span>{renderSuggestion(item.query)}</span>
            </span>
            <span className="muted tiny">{item.meta}</span>
          </button>
        ))}
      </div>

      <div className="two-col">
        <section className="card">
          <div className="section-head">
            <h2>
              <Lightbulb size={16} style={{ marginRight: 6, verticalAlign: 'text-bottom' }} />
              Suggested Queries
            </h2>
            <span className="muted tiny">Click to run</span>
          </div>
          {suggestedQueries.map((item) => (
            <button
              key={item}
              className="query-chip"
              type="button"
              onClick={() => runSearch(item)}
            >
              <span>{item}</span>
              <ArrowRight size={16} />
            </button>
          ))}
        </section>

        <section className="card">
          <div className="section-head">
            <h2>Recent Searches</h2>
            <button className="link-btn" type="button" onClick={() => setHistory([])}>
              Clear history
            </button>
          </div>
          {history.length === 0 ? (
            <p className="muted tiny">No recent searches yet.</p>
          ) : (
            history.map((item) => (
              <button
                key={item.query}
                className="recent-item"
                type="button"
                onClick={() => runSearch(item.query)}
              >
                <span>
                  <strong>{item.query}</strong>
                  <div className="muted tiny">
                    {item.when} · {item.detail}
                  </div>
                </span>
                <span className={`count-badge ${item.tone}`}>{item.count}</span>
              </button>
            ))
          )}
        </section>
      </div>

      <div className="info-row">
        <article className="info-card">
          <WandSparkles size={16} color="#1b4f8a" />
          <h3>Fuzzy & Partial Matching</h3>
          <p>
            Handles spelling variations (e.g., pharmacokinteic) and partial filenames or
            folder paths automatically.
          </p>
        </article>
        <article className="info-card">
          <FileText size={16} color="#1b4f8a" />
          <h3>Indexed File Scope</h3>
          <p>
            Full-text content search covers non-binary files under 500 KB. Larger or binary
            files match by filename and path.
          </p>
        </article>
        <article className="info-card">
          <Search size={16} color="#1b4f8a" />
          <h3>Blinded & Restricted Data</h3>
          <p>
            All search results, snippets, and AI recommendations strictly enforce your CAPE
            project permissions and study blinding rules.
          </p>
        </article>
      </div>
    </div>
  )
}

function renderSuggestion(query: string) {
  const boldBits = [
    'Oncology population PK analysis',
    'renal impairment',
    'CAPE-2025-014',
  ]
  for (const bit of boldBits) {
    if (query.includes(bit)) {
      const [before, after] = query.split(bit)
      return (
        <>
          {before}
          <strong>{bit}</strong>
          {after}
        </>
      )
    }
  }
  return query
}
