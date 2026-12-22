import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { DEFAULT_COMMUNITY } from '../constants.js'

/**
 * The signed-in member's profile row.
 * Created on first sign-in if the database trigger has not made one yet.
 */
export default function useProfile(user) {
  const [profile, setProfile] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!user || !supabase) return undefined

    let cancelled = false

    supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) {
          console.warn(
            'ShareNest: profiles table not reachable — run docs/profiles.sql in the Supabase SQL editor.',
            error.message,
          )
          return
        }
        if (data) {
          setProfile(data)
          return
        }
        const meta = user.user_metadata ?? {}
        const row = {
          id: user.id,
          email: user.email ?? '',
          full_name:
            meta.full_name ?? meta.name ?? (user.email ? user.email.split('@')[0] : 'Member'),
          avatar_url: meta.avatar_url ?? meta.picture ?? '',
          community: DEFAULT_COMMUNITY,
        }
        supabase
          .from('profiles')
          .upsert(row)
          .select()
          .single()
          .then(({ data: created, error: insertError }) => {
            if (cancelled) return
            if (insertError) {
              console.warn('ShareNest: could not create profile.', insertError.message)
              return
            }
            setProfile(created)
          })
          .catch((err) => console.warn('ShareNest: profile insert failed.', err))
      })
      .catch((err) => console.warn('ShareNest: profile load failed.', err))

    return () => {
      cancelled = true
    }
  }, [user])

  const saveProfile = useCallback(
    async (fields) => {
      if (!user) return { ok: false, message: 'Not signed in.' }
      const row = {
        id: user.id,
        email: user.email ?? '',
        full_name: fields.full_name.trim(),
        community: fields.community,
        course: fields.course.trim(),
        bio: fields.bio.trim(),
        avatar_url: profile?.avatar_url ?? '',
      }
      if (!row.full_name) return { ok: false, message: 'Your display name cannot be empty.' }

      if (!supabase) {
        setProfile(row)
        return { ok: true, message: 'Profile saved locally (demo mode).' }
      }

      setSaving(true)
      try {
        const { data, error } = await supabase.from('profiles').upsert(row).select().single()
        if (error) return { ok: false, message: `Could not save: ${error.message}` }
        setProfile(data)
        return { ok: true, message: 'Profile updated.' }
      } catch (err) {
        return { ok: false, message: `Could not save: ${err?.message ?? err}` }
      } finally {
        setSaving(false)
      }
    },
    [profile, user],
  )

  /* Derived, not cleared in an effect: no profile without a user. */
  return { profile: user ? profile : null, saving, saveProfile }
}
