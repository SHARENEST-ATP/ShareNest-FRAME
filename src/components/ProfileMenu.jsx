import Icon from '../lib/Icon.jsx'

export default function ProfileMenu({ identity, mode, onMode, onEditProfile, onSignOut }) {
  return (
    <div className="profile-menu" role="menu">
      <div className="profile-menu-head">
        <span className="profile-avatar-lg">{identity.initials}</span>
        <div className="profile-menu-id">
          <b>{identity.name}</b>
          <small>{identity.email || 'Demo session'}</small>
          <span className="provider-chip">
            <Icon name="shield-check" size={12} /> {identity.provider}
          </span>
        </div>
      </div>

      <div className="profile-menu-meta">
        <Icon name="building-2" size={15} />
        {identity.community}
        {identity.course ? <em>{identity.course}</em> : null}
      </div>

      <button type="button" className="profile-menu-item" role="menuitem" onClick={onEditProfile}>
        <Icon name="pencil" size={16} /> Edit profile
      </button>

      <div className="profile-menu-sep" />

      <div className="mode-row">
        <span>
          <Icon name="sun" size={15} /> Appearance
        </span>
        <div className="mode-switch" role="group" aria-label="Appearance">
          <button
            type="button"
            className={mode === 'light' ? 'on' : ''}
            onClick={() => onMode('light')}
          >
            <Icon name="sun" size={14} /> Light
          </button>
          <button
            type="button"
            className={mode === 'dark' ? 'on' : ''}
            onClick={() => onMode('dark')}
          >
            <Icon name="moon" size={14} /> Dark
          </button>
        </div>
      </div>

      <div className="profile-menu-sep" />

      <button
        type="button"
        className="profile-menu-item danger"
        role="menuitem"
        onClick={onSignOut}
      >
        <Icon name="log-out" size={16} /> Sign out
      </button>
    </div>
  )
}
