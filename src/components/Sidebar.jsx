import Icon from '../lib/Icon.jsx'
import { NAV } from '../constants.js'

export default function Sidebar({
  page,
  onNavigate,
  openCount,
  mobileOpen,
  onCreate,
  onReset,
  account,
  onSignOut,
}) {
  return (
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand">
        <div className="brand-icon">
          <img src="/logo-mark.png" alt="ShareNest logo" width="42" height="42" />
        </div>
        <div>
          Share<span>Nest</span>
          <small>NURTURING COMMUNITY</small>
        </div>
      </div>

      <div className="workspace-label">YOUR WORKSPACE</div>

      <nav className="nav">
        {NAV.map((n) => (
          <button
            key={n.id}
            type="button"
            className={`nav-item ${page === n.id ? 'active' : ''}`}
            onClick={() => onNavigate(n.id)}
          >
            <Icon name={n.icon} size={19} />
            <span>{n.label}</span>
            {n.id === 'explore' ? <span className="nav-count">{openCount}</span> : null}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="community-mini">
          <div className="uni-icon">🎓</div>
          <div>
            <b>University of Colombo</b>
            <small>
              Verified member <Icon name="check-circle-2" size={12} />
            </small>
          </div>
        </div>

        <div className="sidebar-tip">
          <Icon name="sparkles" size={18} />
          <b>Sharing starts here</b>
          <p>Something you need might already be in your community.</p>
          <button type="button" onClick={onCreate}>
            Make a request <Icon name="arrow-right" size={14} />
          </button>
        </div>

        {account ? (
          <div className="account-row">
            <span className="account-avatar">{account.initials}</span>
            <div className="account-id">
              <b>{account.name}</b>
              <small>{account.email}</small>
            </div>
            <button
              type="button"
              className="account-signout"
              title="Sign out"
              aria-label="Sign out"
              onClick={onSignOut}
            >
              <Icon name="log-out" size={16} />
            </button>
          </div>
        ) : null}

        <button type="button" className="reset-btn" onClick={onReset}>
          <Icon name="rotate-ccw" size={14} /> Reset demo data
        </button>
      </div>
    </aside>
  )
}
