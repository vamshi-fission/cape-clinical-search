import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Highlight } from '../components/Highlight'
import { projects } from '../data/mock'

export function AdvancedFilters() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || 'exposure response analysis')
  const [projectId, setProjectId] = useState('')
  const [projectName, setProjectName] = useState('')
  const [areas, setAreas] = useState<string[]>(['Oncology'])
  const [disease, setDisease] = useState('Non-Small Cell Lung Cancer')
  const [category, setCategory] = useState('New Molecular Entity (NME)')
  const [phases, setPhases] = useState<string[]>(['Phase IIb'])
  const [owner, setOwner] = useState('Any Owner')
  const [fileType, setFileType] = useState('All File Types')
  const [fileName, setFileName] = useState('')
  const [modified, setModified] = useState('Last 6 months')
  const [scope, setScope] = useState('All Authorized Projects')
  const [toast, setToast] = useState('')

  const activeFilters = [
    areas.includes('Oncology') ? 'Therapeutic Area: Oncology' : null,
    phases.includes('Phase IIb') ? 'Phase: Phase IIb' : null,
    modified === 'Last 6 months' ? 'Modified: Last 6 months' : null,
  ].filter(Boolean) as string[]

  const results = useMemo(() => {
    return projects.filter((project) => {
      const matchesArea = areas.length === 0 || areas.includes(project.therapeuticArea)
      const matchesPhase = phases.length === 0 || phases.includes(project.phase)
      const matchesId = !projectId || project.id.toLowerCase().includes(projectId.toLowerCase())
      const matchesName =
        !projectName || project.title.toLowerCase().includes(projectName.toLowerCase())
      return matchesArea && matchesPhase && matchesId && matchesName
    })
  }, [areas, phases, projectId, projectName])

  function toggle(list: string[], value: string, setter: (next: string[]) => void) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value])
  }

  function reset() {
    setProjectId('')
    setProjectName('')
    setAreas([])
    setDisease('Non-Small Cell Lung Cancer')
    setCategory('New Molecular Entity (NME)')
    setPhases([])
    setOwner('Any Owner')
    setFileType('All File Types')
    setFileName('')
    setModified('Last 6 months')
    setScope('All Authorized Projects')
  }

  return (
    <div className="page">
      <form
        className="results-search"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <div className="search-row">
          <Search size={16} color="#1b4f8a" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
          <button className="primary-btn" type="submit">
            Search
          </button>
        </div>
        <button className="ghost-btn" type="button" onClick={() => navigate(`/results?q=${encodeURIComponent(query)}`)}>
          <SlidersHorizontal size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          Hide Filters ({activeFilters.length})
        </button>
      </form>

      <div className="filters-layout" style={{ marginTop: 18 }}>
        <aside className="filter-panel">
          <div className="filter-head">
            <strong>Advanced Filters</strong>
            <button className="link-btn" type="button" onClick={reset}>
              Reset all
            </button>
          </div>

          <div className="field">
            <label>Project ID</label>
            <input
              value={projectId}
              onChange={(event) => setProjectId(event.target.value)}
              placeholder="e.g. CAPE-2025-014"
            />
          </div>
          <div className="field">
            <label>Project Name</label>
            <input
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="Filter by title..."
            />
          </div>
          <div className="field">
            <label>Therapeutic Area</label>
            {['Oncology (14)', 'Immunology (6)', 'Neuroscience (4)'].map((label) => {
              const value = label.split(' ')[0]
              return (
                <label className="check" key={label}>
                  <input
                    type="checkbox"
                    checked={areas.includes(value)}
                    onChange={() => toggle(areas, value, setAreas)}
                  />
                  {label}
                </label>
              )
            })}
          </div>
          <div className="field">
            <label>Disease Area</label>
            <select value={disease} onChange={(event) => setDisease(event.target.value)}>
              <option>Non-Small Cell Lung Cancer</option>
              <option>Melanoma</option>
              <option>Solid Tumor</option>
            </select>
          </div>
          <div className="field">
            <label>Development Category</label>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>New Molecular Entity (NME)</option>
              <option>Line Extension</option>
            </select>
          </div>
          <div className="field">
            <label>Development Phase</label>
            {['Phase I', 'Phase IIb', 'Phase III'].map((phase) => (
              <label className="check" key={phase}>
                <input
                  type="checkbox"
                  checked={phases.includes(phase)}
                  onChange={() => toggle(phases, phase, setPhases)}
                />
                {phase}
              </label>
            ))}
          </div>
          <div className="field">
            <label>Project Owner</label>
            <select value={owner} onChange={(event) => setOwner(event.target.value)}>
              <option>Any Owner</option>
              <option>Dr. Elena Vance</option>
              <option>Dr. Marcus Chen</option>
            </select>
          </div>
          <div className="field">
            <label>File Type</label>
            <select value={fileType} onChange={(event) => setFileType(event.target.value)}>
              <option>All File Types</option>
              <option>NONMEM Control Stream</option>
              <option>R Markdown</option>
            </select>
          </div>
          <div className="field">
            <label>File / Folder Name</label>
            <input
              value={fileName}
              onChange={(event) => setFileName(event.target.value)}
              placeholder="Partial name or path..."
            />
          </div>
          <div className="field">
            <label>Date Modified</label>
            <select value={modified} onChange={(event) => setModified(event.target.value)}>
              <option>Last 6 months</option>
              <option>Last 12 months</option>
              <option>Any time</option>
            </select>
          </div>
          <div className="field">
            <label>Project Access Scope</label>
            <select value={scope} onChange={(event) => setScope(event.target.value)}>
              <option>All Authorized Projects</option>
              <option>Owned by me</option>
            </select>
          </div>
          <div className="field">
            <label>Search Within Selected Projects</label>
            <div>
              <span className="filter-pill">CAPE-2025-014</span>{' '}
              <button className="ghost-btn" type="button">
                + Add
              </button>
            </div>
          </div>
        </aside>

        <section>
          <div className="active-filters">
            <strong>Active Filters:</strong>
            {activeFilters.map((filter) => (
              <span className="filter-pill" key={filter}>
                {filter} ×
              </span>
            ))}
          </div>
          <p className="muted">{results.length} matching results</p>
          {results.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="badge-row">
                <span className="chip blue">{project.id}</span>
                <span className="chip">{project.phase}</span>
                <span className="chip green">{project.access}</span>
                <span className="match">{project.match}% Match</span>
              </div>
              <h3>
                <Highlight text={project.title} query={query} />
              </h3>
              <p>
                Matches Therapeutic Area ({project.therapeuticArea}), Disease Area (
                {project.diseaseArea}), {project.phase}, and{' '}
                <Highlight text="exposure-response" query={query} /> efficacy/safety modeling
                deliverables.
              </p>
              <div className="card-foot" style={{ marginTop: 12 }}>
                <span className="muted tiny">
                  Owner: {project.owner} · Updated: {project.lastUpdated}
                </span>
                <button
                  className="link-btn"
                  type="button"
                  onClick={() => {
                    setToast(`Opened ${project.id}`)
                    window.setTimeout(() => setToast(''), 2200)
                  }}
                >
                  Open Project
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  )
}
