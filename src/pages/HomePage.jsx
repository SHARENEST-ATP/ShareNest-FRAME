import Icon from '../lib/Icon.jsx'
import CardsGrid from '../components/CardsGrid.jsx'
import { greeting } from '../lib/format.js'

const STEPS = [
  ['01', 'Post what you need', 'Tell your community what you’re looking for.'],
  ['02', 'Get offers', 'Nearby members respond when they can help.'],
  ['03', 'Borrow with confidence', 'Agree on terms, collect and return with ease.'],
]

export default function HomePage({ requests, liked, firstName, onCreate, onNavigate, onLike, onOpen }) {
  return (
    <>
      <section className="welcome">
        <div className="eyebrow">
          <span className="green-dot" /> YOUR COMMUNITY, CONNECTED
        </div>
        <h1>
          {greeting()}, {firstName} <span className="wave">✳</span>
        </h1>
        <p>Borrow what you need. Share what you have. Make more possible, together.</p>
      </section>

      <section className="hero">
        <div className="hero-copy">
          <div className="hero-kicker">
            <Icon name="sparkles" size={15} /> THE POWER OF SHARING
          </div>
          <h2>
            Need something?
            <br />
            <em>Your community has you.</em>
          </h2>
          <p>
            From calculators to cameras, find what you need from people right around you. No endless
            listings, just real connections.
          </p>
          <button type="button" className="btn btn-white" onClick={onCreate}>
            <Icon name="plus" size={17} /> Post a borrowing request <Icon name="arrow-right" size={17} />
          </button>
        </div>

        <div className="hero-art">
          <div className="hero-circle c1" />
          <div className="hero-circle c2" />
          <div className="float-item item1">
            📷<small>Camera</small>
          </div>
          <div className="float-item item2">
            📚<small>Books</small>
          </div>
          <div className="float-item item3">
            🧮<small>Calculator</small>
          </div>
          <div className="hero-hands">🤝</div>
          <div className="art-label">
            <span>✓</span> Shared with care
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <div className="stat-icon mint">
            <Icon name="clipboard-list" size={20} />
          </div>
          <div>
            <strong>{requests.length}</strong>
            <span>Community requests</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon lilac">
            <Icon name="users" size={20} />
          </div>
          <div>
            <strong>248</strong>
            <span>
              Verified members <sup>DEMO</sup>
            </span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon peach">
            <Icon name="handshake" size={20} />
          </div>
          <div>
            <strong>86</strong>
            <span>
              Items shared <sup>DEMO</sup>
            </span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon blue">
            <Icon name="shield-check" size={20} />
          </div>
          <div>
            <strong>3</strong>
            <span>Community groups</span>
          </div>
        </div>
      </section>

      <div className="section-head">
        <div>
          <h3>Recently requested</h3>
          <p>See what your community needs right now.</p>
        </div>
        <button type="button" className="text-link" onClick={() => onNavigate('explore')}>
          View all requests <Icon name="arrow-right" size={17} />
        </button>
      </div>

      <CardsGrid requests={requests.slice(0, 3)} liked={liked} onLike={onLike} onOpen={onOpen} />

      <section className="bottom-panels">
        <div className="how-panel">
          <h3>How ShareNest works</h3>
          <p>Sharing made simple, safe and local.</p>
          <div className="steps">
            {STEPS.map(([n, title, copy]) => (
              <div className="step" key={n}>
                <span>{n}</span>
                <div>
                  <b>{title}</b>
                  <small>{copy}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="trust-panel">
          <div className="trust-graphic">
            <Icon name="shield-check" size={32} />
          </div>
          <h3>Built on trust.</h3>
          <p>
            Verified memberships, clear borrowing agreements and return tracking make sharing feel
            safer.
          </p>
          <button type="button" onClick={() => onNavigate('community')}>
            Explore your community <Icon name="arrow-up-right" size={16} />
          </button>
        </div>
      </section>
    </>
  )
}
