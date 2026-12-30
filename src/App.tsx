import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AdvancedFilters } from './pages/AdvancedFilters'
import { FileContentSearch } from './pages/FileContentSearch'
import { NoResults } from './pages/NoResults'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { SearchHome } from './pages/SearchHome'
import { SearchResults } from './pages/SearchResults'
import { SimilarProjects } from './pages/SimilarProjects'

export default function App() {
  const location = useLocation()

  return (
    <Layout crumb={crumbFor(location.pathname)}>
      <Routes>
        <Route path="/" element={<SearchHome />} />
        <Route path="/results" element={<SearchResults />} />
        <Route path="/files" element={<FileContentSearch />} />
        <Route path="/similar" element={<SimilarProjects />} />
        <Route path="/empty" element={<NoResults />} />
        <Route path="/filters" element={<AdvancedFilters />} />
        <Route
          path="/dashboard"
          element={
            <PlaceholderPage
              title="Dashboard"
              body="This prototype focuses on Global Search. Use the sidebar to open search, similar analyses, indexed files, or filters."
            />
          }
        />
        <Route
          path="/projects"
          element={
            <PlaceholderPage
              title="Projects"
              body="Authorized CAPE projects appear here in the full product. Search from Global Search to open matching studies."
            />
          }
        />
        <Route
          path="/indexing-scope"
          element={
            <PlaceholderPage
              title="Indexing Scope"
              body="Full-text search covers non-binary files under 500 KB, including .ctl, .Rmd, .csv, and .txt. Binary datasets and archives match by filename and path."
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

function crumbFor(pathname: string) {
  switch (pathname) {
    case '/results':
    case '/empty':
      return 'Global Search / Search Results'
    case '/files':
      return 'Global Search / File Content Search'
    case '/similar':
      return 'Global Search / Similar Projects & Analyses'
    case '/filters':
      return 'Global Search / Advanced Search Filters'
    case '/dashboard':
      return 'Dashboard'
    case '/projects':
      return 'Projects'
    case '/indexing-scope':
      return 'Indexing Scope'
    default:
      return 'Global Search'
  }
}
