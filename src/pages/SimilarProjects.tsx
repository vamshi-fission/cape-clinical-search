import { Sparkles, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { projects } from '../data/mock'

const reasons: Record<string, string> = {
  'CAPE-2024-089':
    'Recommended because this project has a similar therapeutic area (Oncology), two-compartment population PK analysis structure, and renal clearance covariate modeling in Phase IIa.',
  'CAPE-2023-112':
    'Shares NSCLC disease area, AUCss safety/efficacy logistic regression endpoints, and NONMEM 7.5 estimation methodology.',
}

export function SimilarProjects() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initial = params.get('q') || 'Find projects similar to Project 2025-014'
  const [query, setQuery] = useState(initial)
  const [toast, setToast] = useState('')
  const reference = projects[0]
  const similar = [projects[1], projects[2]]

  return (
    <div className="page">
      <form
        className="results-search"
        onSubmit={(event) => {
          event.preventDefault()
          navigate(`/similar?q=${encodeURIComponent(query)}`)
        }}
      >
        <div className="search-row">
          <Sparkles size={16} color="#7c5cbf" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
          <span className="mode-chip">AI Similarity</span>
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
        <button className="tab" type="button" onClick={() => navigate('/results?q=Oncology%20population%20PK%20analysis')}>
          All Results <span>42</span>
        </button>
        <button className="tab" type="button" onClick={() => navigate('/files?q=renal%20impairment')}>
          Files <span>19</span>
        </button>
        <button className="tab active" type="button">
          Similar Projects & Analyses <span>3</span>
        </button>
      </div>

      <section className="ref-card">
        <div className="section-head">
          <span className="chip blue">REFERENCE PROJECT</span>
          <span className="chip">Comparing against authorized historical projects</span>
        </div>
        <h3 style={{ margin: '10px 0 6px' }}>
          {reference.id} {reference.title}
        </h3>
        <p className="muted">
          {reference.therapeuticArea} · {reference.diseaseArea} · {reference.phase} · Owner:{' '}
          {reference.owner}
        </p>
      </section>

      {similar.map((project) => (
        <article className="similar-card" key={project.id}>
          <div className="badge-row">
            <span className="chip blue">{project.id}</span>
            <span className="chip">{project.therapeuticArea}</span>
            <span className="chip">{project.analysisType}</span>
            <span className="match">{project.match}% Similarity</span>
          </div>
          <h3>{project.title}</h3>
          <div className="reason">
            <strong>Reason for similarity: </strong>
            {reasons[project.id]}
          </div>
          <div className="card-foot">
            <span className="muted tiny">
              Owner: {project.owner} · Updated {project.lastUpdated}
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

      <section className="card">
        <div className="section-head">
          <h2>Study & Model Comparison Matrix</h2>
          <span className="muted tiny">Authorized attributes only</span>
        </div>
        <table className="matrix">
          <thead>
            <tr>
              <th>ATTRIBUTE</th>
              <th>CAPE-2025-014 (REF)</th>
              <th>CAPE-2024-089</th>
              <th>CAPE-2023-112</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Therapeutic Area</td>
              <td>Oncology</td>
              <td>Oncology</td>
              <td>Oncology</td>
            </tr>
            <tr>
              <td>Analysis Type</td>
              <td>Population PK + E-R</td>
              <td>Population PK</td>
              <td>Exposure-Response</td>
            </tr>
            <tr>
              <td>Development Phase</td>
              <td>Phase IIb</td>
              <td>Phase IIa</td>
              <td>Phase I/II</td>
            </tr>
            <tr>
              <td>Key Covariates</td>
              <td>CrCL, Body Weight</td>
              <td>CrCL, Albumin</td>
              <td>Dose, Baseline ECOG</td>
            </tr>
          </tbody>
        </table>
      </section>

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  )
}
