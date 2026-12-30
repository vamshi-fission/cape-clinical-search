import { Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

export function NoResults() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initial = params.get('q') || 'raw_interim_pk_archive_2026.zip'
  const [query, setQuery] = useState(initial)

  return (
    <div className="page">
      <form
        className="results-search"
        onSubmit={(event) => {
          event.preventDefault()
          navigate(`/empty?q=${encodeURIComponent(query)}`)
        }}
      >
        <div className="search-row">
          <Search size={16} color="#1b4f8a" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
          <button className="primary-btn" type="submit">
            Search
          </button>
        </div>
      </form>

      <div className="empty-wrap">
        <div className="empty-card">
          <h2>No matching indexed content found</h2>
          <p className="muted">
            We searched project metadata, folder paths, and indexed files for{' '}
            <strong>{query}</strong> within your authorized CAPE scope, but found no matches.
          </p>
          <div className="note-grid">
            <div className="note">
              <strong>Unsupported or Unindexed Format</strong>
              <p className="muted tiny">
                Binary files, compressed archives (.zip, .sas7bdat), and files larger than 500
                KB are not content-indexed. Only filenames and paths are searchable.
              </p>
            </div>
            <div className="note">
              <strong>Access & Study Blinding</strong>
              <p className="muted tiny">
                Restricted or blinded projects you are not authorized to access are excluded
                from all search results, AI summaries, and filename suggestions.
              </p>
            </div>
          </div>
          <div className="card-foot">
            <div>
              <button className="primary-btn" type="button" onClick={() => navigate('/')}>
                Start New Search
              </button>{' '}
              <button className="ghost-btn" type="button" onClick={() => navigate('/filters')}>
                Adjust Filters
              </button>
            </div>
            <button className="link-btn" type="button" onClick={() => navigate('/indexing-scope')}>
              Browse indexed file formats
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
