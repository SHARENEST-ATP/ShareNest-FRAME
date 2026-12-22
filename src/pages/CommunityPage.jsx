import Icon from '../lib/Icon.jsx'
import PageHeading from '../components/PageHeading.jsx'

const GROUP_CARDS = [
  ['📐', 'Faculty of Science', 'Academic tools, books and lab essentials', '126 members'],
  ['💻', 'Computing Students', 'Tech gear, study resources and equipment', '84 members'],
  ['🎭', 'Student Societies', 'Events, creative gear and shared resources', '38 members'],
]

export default function CommunityPage({ onCreate }) {
  return (
    <>
      <PageHeading
        kicker="PEOPLE & PLACES"
        title="My communities"
        subtitle="Trusted circles where borrowing becomes easier."
        onCreate={onCreate}
      />

      <div className="community-banner">
        <div className="community-emblem">🎓</div>
        <div>
          <div className="eyebrow">PRIMARY COMMUNITY</div>
          <h2>University of Colombo</h2>
          <p>
            <Icon name="shield-check" size={15} /> Verified member · Colombo, Sri Lanka
          </p>
        </div>
        <span className="pill pill-green">Active</span>
      </div>

      <div className="section-head">
        <div>
          <h3>Your groups</h3>
          <p>Requests can be shared with specific groups.</p>
        </div>
      </div>

      <div className="group-grid">
        {GROUP_CARDS.map(([emoji, name, blurb, members]) => (
          <div className="group-card" key={name}>
            <div className="group-emoji">{emoji}</div>
            <h3>{name}</h3>
            <p>{blurb}</p>
            <div>
              <Icon name="users" size={15} />
              {members}
              <Icon name="check-circle-2" size={15} className="group-check" />
            </div>
          </div>
        ))}
      </div>

      <div className="info-note">
        <Icon name="info" size={20} />
        <div>
          <b>How verification works</b>
          <p>
            In a production platform, authorised community administrators would verify membership
            before granting access. This sample uses simulated membership data.
          </p>
        </div>
      </div>
    </>
  )
}
