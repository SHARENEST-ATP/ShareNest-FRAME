/* Shared formatting and mapping helpers. */

export function timeAgo(iso) {
  try {
    const diff = Date.now() - new Date(iso).getTime()
    const mins = Math.round(diff / 60000)
    if (mins < 1) return 'Just now'
    if (mins < 60) return `${mins} min ago`
    const hrs = Math.round(mins / 60)
    if (hrs < 24) return `${hrs} hour${hrs === 1 ? '' : 's'} ago`
    const days = Math.round(hrs / 24)
    return `${days} day${days === 1 ? '' : 's'} ago`
  } catch {
    return 'Recently'
  }
}

/** Supabase row -> the shape the UI uses. */
export function rowToRequest(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description,
    duration: row.duration,
    date: row.date_label,
    location: row.location,
    fee: row.fee,
    group: row.group_name,
    emoji: row.emoji,
    community: row.community,
    by: row.created_by,
    avatar: row.avatar,
    color: row.color,
    status: row.status,
    offers: row.offers,
    created: timeAgo(row.created_at),
  }
}

/** UI shape -> a Supabase row. */
export function requestToRow(r) {
  return {
    title: r.title,
    category: r.category,
    description: r.description,
    duration: r.duration,
    date_label: r.date,
    location: r.location,
    fee: r.fee,
    group_name: r.group,
    emoji: r.emoji,
    community: r.community,
    created_by: r.by,
    avatar: r.avatar,
    color: r.color,
    status: r.status,
    offers: r.offers,
  }
}

export function initialsFrom(name) {
  const parts = String(name || '').trim().split(/[\s._-]+/).filter(Boolean)
  if (!parts.length) return 'SN'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export function friendlyAuthError(msg) {
  const m = String(msg || 'Something went wrong.')
  const low = m.toLowerCase()
  if (low.includes('not authorized') || low.includes('not_authorized')) {
    return "That address is not authorised yet. Supabase's built-in mailer only delivers to members of the project organisation — ask to be invited, or use Continue with Google."
  }
  if (low.includes('rate limit') || low.includes('over_email_send') || low.includes('429')) {
    return 'Email limit reached for this hour (the free tier allows 2). Try again later, or use Continue with Google.'
  }
  if (low.includes('redirect')) {
    return 'This address is not in the Supabase redirect list. Add it under Authentication > URL Configuration.'
  }
  if (low.includes('failed to fetch') || low.includes('networkerror') || low.includes('load failed')) {
    return 'Could not reach Supabase. Check your connection and that VITE_SUPABASE_URL is correct.'
  }
  return m
}

export function redirectTarget() {
  return window.location.origin + window.location.pathname
}
