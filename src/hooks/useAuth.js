import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { friendlyAuthError, redirectTarget } from '../lib/format.js'

const WATCHDOG_MS = 20000

/**
 * Session handling: Google OAuth and passwordless email links.
 * Every promise is caught — an unhandled rejection used to leave the
 * sign-in button spinning forever with no message.
 */
export default function useAuth() {
  const [session, setSession] = useState(null)
  /* With no client there is nothing to wait for, so start ready. */
  const [ready, setReady] = useState(() => !supabase)
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [emailSent, setEmailSent] = useState(false)
  const timer = useRef(null)

  const stopWatchdog = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }, [])

  const fail = useCallback(
    (err) => {
      stopWatchdog()
      setBusy(false)
      setError(friendlyAuthError(err?.message ?? err))
    },
    [stopWatchdog],
  )

  const startWatchdog = useCallback(
    (label) => {
      stopWatchdog()
      timer.current = setTimeout(() => {
        setBusy(false)
        setError(
          `${label} timed out after 20 seconds. Check the browser console and the Network tab for the failing request.`,
        )
      }, WATCHDOG_MS)
    },
    [stopWatchdog],
  )

  useEffect(() => {
    if (!supabase) return undefined

    supabase.auth
      .getSession()
      .then(({ data }) => {
        setSession(data?.session ?? null)
        setReady(true)
      })
      .catch((err) => {
        setReady(true)
        setError(friendlyAuthError(err?.message))
      })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next ?? null)
      setReady(true)
      if (next) {
        setEmailSent(false)
        setBusy(false)
      }
    })

    return () => {
      sub?.subscription?.unsubscribe()
      stopWatchdog()
    }
  }, [stopWatchdog])

  const signInWithGoogle = useCallback(() => {
    if (!supabase) return
    setBusy(true)
    setError('')
    startWatchdog('Google sign-in')
    supabase.auth
      .signInWithOAuth({ provider: 'google', options: { redirectTo: redirectTarget() } })
      .then(({ error: err }) => {
        if (err) fail(err)
        /* on success the browser navigates away to Google */
      })
      .catch(fail)
  }, [fail, startWatchdog])

  const sendMagicLink = useCallback(() => {
    if (!supabase) return
    const address = email.trim()
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)) {
      setError('Enter a valid email address.')
      return
    }
    setBusy(true)
    setError('')
    startWatchdog('Sending the sign-in link')
    supabase.auth
      .signInWithOtp({ email: address, options: { emailRedirectTo: redirectTarget() } })
      .then(({ error: err }) => {
        stopWatchdog()
        setBusy(false)
        if (err) {
          fail(err)
          return
        }
        setEmailSent(true)
      })
      .catch(fail)
  }, [email, fail, startWatchdog, stopWatchdog])

  const signOut = useCallback(() => {
    if (!supabase) {
      setSession(null)
      return
    }
    supabase.auth
      .signOut()
      .then(() => {
        setSession(null)
        setEmailSent(false)
        setEmail('')
      })
      .catch((err) => setError(friendlyAuthError(err?.message)))
  }, [])

  return {
    session,
    user: session?.user ?? null,
    ready,
    email,
    setEmail,
    busy,
    error,
    setError,
    emailSent,
    setEmailSent,
    signInWithGoogle,
    sendMagicLink,
    signOut,
  }
}
