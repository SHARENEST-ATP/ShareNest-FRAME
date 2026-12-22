import Icon from '../lib/Icon.jsx'
import { authProblem, supabase } from '../lib/supabase.js'

function Feature({ icon, title, copy }) {
  return (
    <li>
      <Icon name={icon} size={17} />
      <div>
        <b>{title}</b>
        <span>{copy}</span>
      </div>
    </li>
  )
}

/** The sign-in gate shown whenever there is no session. */
export default function AuthScreen({ auth, onDemo }) {
  const { ready, busy, error, email, setEmail, emailSent, setEmailSent, setError } = auth

  let panel
  if (!ready) {
    panel = (
      <div className="auth-loading">
        <Icon name="loader" size={26} className="spin" />
        <p>Checking your session…</p>
      </div>
    )
  } else if (!supabase) {
    const why =
      authProblem === 'library'
        ? ['Could not reach Supabase', 'The Supabase client did not load. Check your connection, then reload this page.']
        : [
            'Supabase is not configured',
            'Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local to turn on sign-in.',
          ]
    panel = (
      <>
        <div className="auth-alert">
          <Icon name="info" size={18} />
          <div>
            <b>{why[0]}</b>
            <p>{why[1]}</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary auth-btn" onClick={onDemo}>
          <Icon name="arrow-right" size={17} /> Continue in demo mode
        </button>
      </>
    )
  } else if (emailSent) {
    panel = (
      <>
        <div className="auth-sent">
          <Icon name="mail" size={30} />
          <h2>Check your inbox</h2>
          <p>
            We sent a sign-in link to <b>{email}</b>. Open it on this device to continue.
          </p>
        </div>
        <button
          type="button"
          className="auth-back"
          onClick={() => {
            setEmailSent(false)
            setError('')
          }}
        >
          <Icon name="arrow-left" size={15} /> Use a different email
        </button>
      </>
    )
  } else {
    panel = (
      <>
        <button type="button" className="auth-google" disabled={busy} onClick={auth.signInWithGoogle}>
          <Icon name={busy ? 'loader' : 'user-round'} size={18} className={busy ? 'spin' : ''} />
          {' '}Continue with Google
        </button>

        <div className="auth-divider">
          <span>or sign in with email</span>
        </div>

        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault()
            auth.sendMagicLink()
          }}
        >
          <label>
            Email address
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="you@university.lk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <button type="submit" className="btn btn-primary auth-btn" disabled={busy}>
            <Icon name={busy ? 'loader' : 'mail'} size={17} className={busy ? 'spin' : ''} />
            {' '}Email me a sign-in link
          </button>
        </form>

        {error ? (
          <p className="auth-error">
            <Icon name="info" size={15} />
            {error}
          </p>
        ) : null}

        <p className="auth-fineprint">
          By continuing you agree to share your name and email with your ShareNest community.
        </p>
      </>
    )
  }

  return (
    <div className="auth-screen">
      <div className="auth-stars" />
      <section className="auth-card">
        <div className="auth-brand">
          <img src="/logo-mark.png" alt="ShareNest" width="76" height="76" />
          <div className="brand auth-wordmark">
            <div>
              Share<span>Nest</span>
              <small>NURTURING COMMUNITY</small>
            </div>
          </div>
        </div>
        <h1>Welcome back.</h1>
        <p className="auth-sub">
          Sign in to borrow what you need and share what you have, inside your verified community.
        </p>
        {panel}
      </section>

      <aside className="auth-aside">
        <div className="auth-kicker">
          <Icon name="sparkles" size={15} /> THE POWER OF SHARING
        </div>
        <h2>
          Need something?
          <br />
          <em>Your community has you.</em>
        </h2>
        <ul className="auth-features">
          <Feature
            icon="shield-check"
            title="Verified communities"
            copy="Only approved members of your university or residence can see your requests."
          />
          <Feature
            icon="handshake"
            title="Request first"
            copy="Post what you need instead of scrolling endless listings."
          />
          <Feature
            icon="check-circle-2"
            title="Borrow with confidence"
            copy="Condition photos, agreed return dates and dispute support."
          />
        </ul>
      </aside>
    </div>
  )
}
