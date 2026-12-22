import { useCallback, useEffect, useState } from 'react'
import { MODE_KEY } from '../constants.js'

function readMode() {
  try {
    return localStorage.getItem(MODE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

/** Light / dark appearance, stored per device and applied to <html data-mode>. */
export default function useMode() {
  const [mode, setMode] = useState(readMode)

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#070c1a' : '#0b1f72')
    try {
      localStorage.setItem(MODE_KEY, mode)
    } catch {
      /* private browsing — the choice just won't persist */
    }
  }, [mode])

  const choose = useCallback((next) => setMode(next === 'dark' ? 'dark' : 'light'), [])

  return [mode, choose]
}
