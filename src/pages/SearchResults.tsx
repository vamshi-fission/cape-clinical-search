import { Folder, SlidersHorizontal, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Highlight } from '../components/Highlight'
import { files, folders, projects } from '../data/mock'

const tabs = [
  { id: 'all', label: 'All Results', count: 42 },
  { id: 'projects', label: 'Projects', count: 12 },
  { id: 'files', label: 'Files', count: 19 },
  { id: 'folders', label: 'Folders', count: 5 },
  { id: 'metadata', label: 'Project Metadata', count: 3 },
  { id: 'similar', label: 'Similar Projects & Analyses', count: 3 },
]

export function SearchResults() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initial = params.get('q') || 'Find projects related to Oncology population PK analysis'
  const [query, setQuery] = useState(initial)
  const [tab, setTab] = useState('all')
  const [toast, setToast] = useState('')

  const visibleProjects = useMemo(() => {
    if (tab === 'files' || tab === 'folders') return []
    return projects.slice(0, 2)
  }, [tab])

  function openToast(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2200)
  }

  return (
    <div className="page">
      <form
        className="results-search"
        onSubmit={(event) => {
          event.preventDefault()
          navigate(`/results?q=${encodeURIComponent(query)}`)
        }}
      >
        <div className="search-row">
          <Sparkles size={16} color="#1b4f8a" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
          <span className="mode-chip">AI Fuzzy</span>
          <button className="primary-btn" type="submit">
            Search
          </button>
        </div>
        <button className="ghost-btn" type="button" onClick={() => navigate(`/filters?q=${encodeURIComponent(query)}`)}>
          <SlidersHorizontal size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          Filters
        </button>
      </form>

      <div className="tabs">
        {tabs.map((item) => (
          <button
            key={item.id}
            className={`tab ${tab === item.id ? 'active' : ''}`}
            type="button"
            onClick={() => {
              if (item.id === 'files') navigate(`/files?q=${encodeURIComponent('Find files related to renal impairment and dose escalation')}`)
              else if (item.id === 'similar') navigate(`/similar?q=${encodeURIComponent('Find projects similar to Project 2025-014')}`)
              else setTab(item.id)
            }}
          >
            {item.label}
            <span>{item.count}</span>
          </button>
        ))}
      </div>

      {(tab === 'all' || tab === 'projects' || tab === 'metadata') && (
        <>
          <div className="summary-card">
            <div className="section-head">
              <strong>
                <Sparkles size={14} style={{ marginRight: 6 }} />
                AI Search Summary
              </strong>
              <span className="chip blue">Authorized Scope Only</span>
            </div>
            <p>
              Matched <strong>12 Oncology projects</strong> and <strong>19 indexed analysis files</strong>{' '}
              referencing <mark>population PK</mark> modeling, two-compartment clearance covariates,
              and exposure-response endpoints. Lead study CAPE-2025-014 contains finalized NONMEM
              control streams and Phase IIb clinical pharmacology reports.
            </p>
          </div>

          <div className="section-head" style={{ marginBottom: 12 }}>
            <h2 className="section-title">Projects</h2>
            <span className="muted tiny">Showing 2 of 12</span>
          </div>

          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="badge-row">
                <span className="chip blue">{project.id}</span>
                <span className="chip">{project.phase}</span>
                <span className="chip">{project.therapeuticArea}</span>
                <span className="match">{project.match}% Match</span>
              </div>
              <h3>
                <Highlight text={project.title} query={query} />
              </h3>
              <p>{project.description}</p>
              <div className="meta-grid">
                <div>
                  <span>Project Owner</span>
                  {project.owner}
                </div>
                <div>
                  <span>Therapeutic Area</span>
                  {project.therapeuticArea}
                </div>
                <div>
                  <span>Disease Area</span>
                  {project.diseaseArea}
                </div>
                <div>
                  <span>Last Updated</span>
                  {project.lastUpdated}
                </div>
              </div>
              <div className="card-foot">
                {project.id === 'CAPE-2025-014' ? (
                  <button
                    className="link-btn"
                    type="button"
                    onClick={() => navigate('/similar?q=Find%20projects%20similar%20to%20Project%202025-014')}
                  >
                    View 3 similar projects
                  </button>
                ) : (
                  <span />
                )}
                <button className="primary-btn" type="button" onClick={() => openToast(`Opened ${project.id}`)}>
                  Open Project
                </button>
              </div>
            </article>
          ))}
        </>
      )}

      {(tab === 'all' || tab === 'files' || tab === 'folders') && (
        <div className="file-grid">
          <article className="file-card">
            <div className="badge-row">
              <strong>{files[1].name}</strong>
              <span className="match">94%</span>
            </div>
            <div className="muted tiny">{files[1].path}</div>
            <div className="code-block">
              <Highlight
                text={'$PROBLEM Oncology Population PK Two-Compartment Model\n$PK CL = THETA(1) * (CRCL/90)**THETA(4) * EXP(ETA(1))'}
                query="Oncology Population PK"
              />
            </div>
            <div className="card-foot" style={{ marginTop: 12 }}>
              <span className="muted tiny">48 KB · Modified Dec 11, 2026</span>
              <button className="link-btn" type="button" onClick={() => navigate('/files?q=renal%20impairment')}>
                View all 19 files
              </button>
            </div>
          </article>

          <article className="file-card">
            <div className="badge-row">
              <Folder size={16} />
              <strong>{folders[0].name}</strong>
              <span className="chip">Folder</span>
            </div>
            <div className="muted tiny">{folders[0].path}</div>
            <p style={{ marginTop: 12 }}>{folders[0].detail}</p>
            <div className="card-foot" style={{ marginTop: 16 }}>
              <span className="muted tiny">Associated CAPE-2025-014</span>
              <button className="link-btn" type="button" onClick={() => openToast('Opened folder')}>
                Open Folder
              </button>
            </div>
          </article>
        </div>
      )}

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  )
}
