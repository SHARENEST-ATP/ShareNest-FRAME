import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { STORAGE_KEY } from '../constants.js'
import { seedLoans, seedRequests } from '../data/seed.js'
import { requestToRow, rowToRequest } from '../lib/format.js'

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

/** Borrowing requests and loans, backed by Supabase with a local fallback. */
export default function useRequests(session) {
  const saved = readSaved()
  const [requests, setRequests] = useState(saved?.requests ?? seedRequests)
  const [loans, setLoans] = useState(saved?.loans ?? seedLoans)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ requests, loans }))
    } catch {
      /* storage unavailable — the app still works for this session */
    }
  }, [requests, loans])

  useEffect(() => {
    if (!supabase || !session) return
    supabase
      .from('requests')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          console.warn(
            'ShareNest: could not load from Supabase, showing local demo data instead.',
            error.message,
          )
          return
        }
        if (data?.length) setRequests(data.map(rowToRequest))
      })
      .catch((err) => console.warn('ShareNest: request load failed.', err))
  }, [session])

  const addRequest = useCallback((request) => {
    setRequests((list) => [request, ...list])
    if (!supabase) return
    supabase
      .from('requests')
      .insert(requestToRow(request))
      .select()
      .single()
      .then(({ data, error }) => {
        if (error) {
          console.warn('Supabase insert failed, kept local copy only:', error.message)
          return
        }
        setRequests((list) => list.map((r) => (r.id === request.id ? rowToRequest(data) : r)))
      })
      .catch((err) => console.warn('ShareNest: request insert failed.', err))
  }, [])

  const addOffer = useCallback((id) => {
    setRequests((list) => list.map((r) => (r.id === id ? { ...r, offers: r.offers + 1 } : r)))
  }, [])

  const cancelRequest = useCallback((id) => {
    setRequests((list) => list.map((r) => (r.id === id ? { ...r, status: 'Cancelled' } : r)))
  }, [])

  const markReturned = useCallback((id) => {
    setLoans((list) =>
      list.map((l) =>
        String(l.id) === String(id)
          ? { ...l, status: 'Returned', detail: 'Successfully returned' }
          : l,
      ),
    )
  }, [])

  const resetDemoData = useCallback(() => {
    setRequests(seedRequests)
    setLoans(seedLoans)
  }, [])

  return { requests, loans, addRequest, addOffer, cancelRequest, markReturned, resetDemoData }
}
