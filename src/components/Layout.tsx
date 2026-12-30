import {
  Bell,
  Files,
  FolderKanban,
  LayoutGrid,
  ScanSearch,
  Search,
  Shield,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { currentUser } from '../data/mock'

const workspaceNav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/', label: 'Global Search', icon: Search },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/similar', label: 'Similar Analyses', icon: Sparkles },
]

const repositoryNav = [
  { to: '/files', label: 'Indexed Files', icon: Files },
  { to: '/filters', label: 'Filter Explorer', icon: SlidersHorizontal },
  { to: '/indexing-scope', label: 'Indexing Scope', icon: ScanSearch },
]

type LayoutProps = {
  children: ReactNode
  crumb: string
}

export function Layout({ children, crumb }: LayoutProps) {
  const location = useLocation()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">C</div>
          <div>
            <div className="brand-name">CAPE</div>
            <div className="brand-sub">Clinical Analysis</div>
          </div>
        </div>

        <div className="nav-section">
          <div className="nav-label">WORKSPACE</div>
          {workspaceNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-item ${
                  (item.to === '/' && isSearchRoute(location.pathname)) ||
                  (isActive && item.to !== '/' && !isSearchRoute(location.pathname))
                    ? 'active'
                    : ''
                }`
              }
            >
              <item.icon />
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="nav-section">
          <div className="nav-label">REPOSITORY</div>
          {repositoryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-item ${isActive && !isSearchRoute(location.pathname) ? 'active' : ''}`
              }
            >
              <item.icon />
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="sidebar-user">
          <div className="avatar">{currentUser.initials}</div>
          <div>
            <div className="user-name">{currentUser.name}</div>
            <div className="user-role">{currentUser.role}</div>
            <div className="user-access">
              <Shield size={11} style={{ display: 'inline', marginRight: 4 }} />
              {currentUser.access}
            </div>
          </div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="crumbs">
            CAPE / <strong>{crumb}</strong>
          </div>
          <div className="topbar-right">
            <div className="permission-pill">
              Search results are limited to content you have permission to access.
            </div>
            <button className="icon-btn" type="button" aria-label="Notifications">
              <Bell size={16} />
            </button>
          </div>
        </header>
        {children}
      </div>
    </div>
  )
}

function isSearchRoute(pathname: string) {
  return ['/', '/results', '/empty', '/files', '/similar', '/filters'].includes(pathname)
}
