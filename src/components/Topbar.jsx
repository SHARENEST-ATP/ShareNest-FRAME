import { useEffect, useRef } from 'react'
import Icon from '../lib/Icon.jsx'
import { NAV } from '../constants.js'
import ProfileMenu from './ProfileMenu.jsx'

export default function Topbar({
  page,
  identity,
  mode,
  onMode,
  onEditProfile,
  onSignOut,
  alertsOpen,
  onToggleAlerts,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onOpenMobile,
}) {
  const wrap = useRef(null)
  const current = NAV.find((n) => n.id === page)

  useEffect(() => {
    if (!menuOpen) return undefined
    const away = (e) => {
      if (wrap.current && !wrap.current.contains(e.target)) onCloseMenu()
    }
    const esc = (e) => {
      if (e.key === 'Escape') onCloseMenu()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [menuOpen, onCloseMenu])

  return (
    <header className="topbar">
      <div className="top-left">
        <button
          type="button"
          className="icon-button mobile-toggle"
          aria-label="Open menu"
          onClick={onOpenMobile}
        >
          <Icon name="menu" size={22} />
        </button>
        <span className="breadcrumb">Community space</span>
        <span className="slash">/</span>
        <b>{current?.label ?? ''}</b>
      </div>

      <div className="top-actions">
        <span className="verified-chip">
          <Icon name="shield-check" size={14} /> Verified community
        </span>

        <div className="notification-wrap">
          <button
            type="button"
            className="icon-button notify"
            aria-label="Notifications"
            onClick={onToggleAlerts}
          >
            <Icon name="bell" size={19} />
            <i />
          </button>
          {alertsOpen ? (
            <div className="notifications">
              <b>Notifications</b>
              <p>Welcome to ShareNest! Your community is ready to share.</p>
              <p>Tip: Post a request to find something you need.</p>
            </div>
          ) : null}
        </div>

        <div className="profile-wrap" ref={wrap}>
          <button
            type="button"
            className="user-avatar"
            aria-haspopup="true"
            aria-expanded={menuOpen}
            title={identity.email || 'Demo session'}
            onClick={onToggleMenu}
          >
            {identity.initials}
          </button>
          {menuOpen ? (
            <ProfileMenu
              identity={identity}
              mode={mode}
              onMode={onMode}
              onEditProfile={onEditProfile}
              onSignOut={onSignOut}
            />
          ) : null}
        </div>
      </div>
    </header>
  )
}
