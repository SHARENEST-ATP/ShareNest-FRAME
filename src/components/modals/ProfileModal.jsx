import { useState } from 'react'
import Icon from '../../lib/Icon.jsx'
import { COMMUNITIES, DEFAULT_COMMUNITY } from '../../constants.js'

export default function ProfileModal({ identity, profile, saving, onCancel, onSave }) {
  const [form, setForm] = useState({
    full_name: profile?.full_name ?? identity.name,
    community: profile?.community ?? DEFAULT_COMMUNITY,
    course: profile?.course ?? '',
    bio: profile?.bio ?? '',
  })

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  return (
    <>
      <div className="modal-kicker">
        <Icon name="user-round" size={16} /> YOUR PROFILE
      </div>
      <h2>Edit your profile</h2>
      <p className="modal-sub">
        This is what other members of your community see next to your requests and offers.
      </p>

      <div className="profile-head">
        <span className="profile-avatar-lg">{identity.initials}</span>
        <div>
          <b>{identity.email}</b>
          <small>{identity.provider}</small>
        </div>
      </div>

      <form
        className="request-form"
        onSubmit={(e) => {
          e.preventDefault()
          onSave(form)
        }}
      >
        <label>
          Display name <span>*</span>
          <input
            name="full_name"
            maxLength={60}
            required
            value={form.full_name}
            onChange={set('full_name')}
            placeholder="How your name appears"
          />
        </label>

        <label>
          Community
          <select name="community" value={form.community} onChange={set('community')}>
            {COMMUNITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Course or role
          <input
            name="course"
            maxLength={60}
            value={form.course}
            onChange={set('course')}
            placeholder="e.g. BSc Computer Science, Year 2"
          />
        </label>

        <label>
          About you
          <textarea
            name="bio"
            rows={3}
            maxLength={240}
            value={form.bio}
            onChange={set('bio')}
            placeholder="A line about what you are happy to lend..."
          />
        </label>

        <div className="modal-actions">
          <button type="button" className="outline-btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Icon name={saving ? 'loader' : 'check'} size={16} className={saving ? 'spin' : ''} />
            {' '}Save profile
          </button>
        </div>
      </form>
    </>
  )
}
