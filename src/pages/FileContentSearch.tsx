import { FileText, Search, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Highlight } from '../components/Highlight'
import { files } from '../data/mock'

export function FileContentSearch() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initial = params.get('q') || 'Find files related to renal impairment and dose escalation'
  const [query, setQuery] = useState(initial)
  const [expanded, setExpanded] = useState(false)
  const [toast, setToast] = useState('')

  return (
    <div className="page">
      <form
        className="results-search"
        onSubmit={(event) => {
          event.preventDefault()
          navigate(`/files?q=${encodeURIComponent(query)}`)
        }}
      >
        <div className="search-row">
          <Sparkle />
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
          <span className="mode-chip">Content Index</span>
          <button className="primary-btn" type="submit">
            Search
          </button>
        </div>
        <button className="ghost-btn" type="button" onClick={() => navigate('/filters')}>
          <SlidersHorizontal size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          Filters
        </button>
      </form>

      <div className="tabs">
        <button className="tab" type="button" onClick={() => navigate(`/results?q=${encodeURIComponent(query)}`)}>
          All Results <span>42</span>
        </button>
        <button className="tab" type="button" onClick={() => navigate(`/results?q=${encodeURIComponent(query)}`)}>
          Projects <span>12</span>
        </button>
        <button className="tab active" type="button">
          Files <span>19</span>
        </button>
        <button className="tab" type="button" onClick={() => navigate('/similar?q=Find%20projects%20similar%20to%20Project%202025-014')}>
          Similar Projects & Analyses <span>3</span>
        </button>
      </div>

      <div className="banner">
        <span>
          Full-text content search covers indexed non-binary files under 500 KB. Binary or
          oversized datasets match by filename and path only.
        </span>
        <strong>19 matching files</strong>
      </div>

      {files
        .filter((file) => file.kind !== 'Folder')
        .map((file) => (
          <article className="file-card" key={file.name}>
            <div className="badge-row">
              <FileText size={16} />
              <strong>{file.name}</strong>
              <span className={`chip ${file.indexed ? 'green' : 'yellow'}`}>
                {file.indexed ? `Content Indexed · ${file.size}` : `Filename & Path Match Only · ${file.size}`}
              </span>
              <span className="match">{file.match}% Match</span>
            </div>
            <div className="muted tiny">
              {file.path} · Project {file.projectId} ({file.projectLabel})
            </div>
            {file.snippet ? (
              <div className={file.kind.includes('NONMEM') ? 'code-block' : 'snippet'}>
                <Highlight
                  text={
                    expanded && file.name.endsWith('.Rmd')
                      ? `${file.snippet} Additional context: exposure-response modeling used AUCss quartiles, and dose escalation decisions were documented in the same safety assessment appendix.`
                      : file.snippet
                  }
                  query={query}
                />
              </div>
            ) : null}
            {file.note ? <div className="snippet">{file.note}</div> : null}
            <div className="card-foot" style={{ marginTop: 12 }}>
              <span className="muted tiny">
                Modified {file.modified} · {file.kind}
              </span>
              <div>
                {file.name.endsWith('.Rmd') ? (
                  <button className="link-btn" type="button" onClick={() => setExpanded((value) => !value)}>
                    {expanded ? 'Collapse snippet' : 'Expand full snippet'}
                  </button>
                ) : null}{' '}
                <button
                  className={file.indexed ? 'primary-btn' : 'ghost-btn'}
                  type="button"
                  onClick={() => {
                    setToast(file.indexed ? `Opened ${file.name}` : `Opened metadata for ${file.name}`)
                    window.setTimeout(() => setToast(''), 2200)
                  }}
                >
                  {file.indexed ? 'Open File' : 'View Metadata'}
                </button>
              </div>
            </div>
          </article>
        ))}

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  )
}

function Sparkle() {
  return <Search size={16} color="#1b4f8a" />
}
