import Icon from '../lib/Icon.jsx'
import PageHeading from '../components/PageHeading.jsx'

const APPROVALS = [
  ['SM', 'Sajith M.', 'Faculty of Science'],
  ['PR', 'Piumi R.', 'Computing Students'],
  // ['AS', 'Anura S.', 'Faculty of Science'],
]

export default function AdminPage({ requests, onApprove }) {
  return (
    <>
      <div className="admin-tag">
        <Icon name="shield-check" size={15} /> DEMONSTRATION ONLY
      </div>

      <PageHeading
        kicker="COMMUNITY MANAGEMENT"
        title="Admin overview"
        subtitle="A preview of the tools available to verified community administrators."
      />

      <div className="stats admin-stats">
        <div className="stat">
          <div className="stat-icon mint">
            <Icon name="users" size={20} />
          </div>
          <div>
            <strong>248</strong>
            <span>
              Members <sup>DEMO</sup>
            </span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon lilac">
            <Icon name="clipboard-list" size={20} />
          </div>
          <div>
            <strong>{requests.length}</strong>
            <span>Total requests</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon peach">
            <Icon name="clock-3" size={20} />
          </div>
          <div>
            <strong>2</strong>
            <span>
              Pending approvals <sup>DEMO</sup>
            </span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon blue">
            <Icon name="shield-check" size={20} />
          </div>
          <div>
            <strong>0</strong>
            <span>
              Open disputes <sup>DEMO</sup>
            </span>
          </div>
        </div>
      </div>

      <div className="admin-grid">
        <div className="admin-panel">
          <h3>Recent community requests</h3>
          <p>Overview of the latest borrowing activity.</p>
          {requests.slice(0, 5).map((r) => (
            <div className="admin-row" key={r.id}>
              <span>{r.emoji}</span>
              <div>
                <b>{r.title}</b>
                <small>
                  {r.by} · {r.group}
                </small>
              </div>
              <span className="pill pill-green">{r.status}</span>
            </div>
          ))}
        </div>

        <div className="admin-panel">
          <h3>Membership approvals</h3>
          <p>Illustrative requests for verification.</p>
          {APPROVALS.map(([initials, name, group]) => (
            <div className="approval" key={name}>
              <div className="small-avatar">{initials}</div>
              <div>
                <b>{name}</b>
                <small>{group}</small>
              </div>
              <button type="button" onClick={onApprove} aria-label={`Approve ${name}`}>
                <Icon name="check" size={16} />
              </button>
            </div>
          ))}
          <div className="info-note compact">
            <Icon name="lock-keyhole" size={18} />
            <p>Real administration requires server-side authorization and an audit log.</p>
          </div>
        </div>
      </div>
    </>
  )
}
