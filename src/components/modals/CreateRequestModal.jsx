import { useState } from 'react'
import Icon from '../../lib/Icon.jsx'
import { DURATIONS, GROUPS, emptyForm } from '../../constants.js'
import { categories } from '../../data/seed.js'

export default function CreateRequestModal({ initial, onCancel, onSubmit }) {
  const [form, setForm] = useState(initial ?? emptyForm())

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  return (
    <>
      <div className="modal-kicker">
        <Icon name="sparkles" size={16} /> SHARE YOUR NEED
      </div>
      <h2>What are you looking for?</h2>
      <p className="modal-sub">
        Post a request to your verified community. Someone nearby might have just what you need.
      </p>

      <form
        className="request-form"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit(form)
        }}
      >
        <label>
          Item name <span>*</span>
          <input
            name="title"
            maxLength={90}
            required
            value={form.title}
            onChange={set('title')}
            placeholder="e.g. Scientific calculator"
          />
        </label>

        <label>
          Category
          <select name="category" value={form.category} onChange={set('category')}>
            {categories.slice(1).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Description <span>*</span>
          <textarea
            name="description"
            required
            rows={3}
            maxLength={450}
            value={form.description}
            onChange={set('description')}
            placeholder="Tell your community a little about what you need..."
          />
        </label>

        <div className="form-row">
          <label>
            When do you need it?
            <input name="date" type="date" value={form.date} onChange={set('date')} />
          </label>
          <label>
            For how long?
            <select name="duration" value={form.duration} onChange={set('duration')}>
              {DURATIONS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Preferred handover
            <input
              name="location"
              value={form.location}
              onChange={set('location')}
              placeholder="e.g. Main library"
            />
          </label>
          <label>
            Budget / fee
            <input
              name="fee"
              value={form.fee}
              onChange={set('fee')}
              placeholder="Free preferred"
            />
          </label>
        </div>

        <label>
          Share with group
          <select name="group" value={form.group} onChange={set('group')}>
            {GROUPS.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>

        <div className="modal-actions">
          <button type="button" className="outline-btn" onClick={() => onCancel(form)}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            <Icon name="send" size={16} /> Publish request
          </button>
        </div>
      </form>
    </>
  )
}
