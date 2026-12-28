import { useEffect, useState } from 'react'

export default function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: '' })

  useEffect(() => {
    let active = true
    setState({ data: null, loading: true, error: '' })

    const load = async (tries = 3) => {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(8000) })
        if (!res.ok) throw new Error('Request failed')
        const data = await res.json()
        if (active) setState({ data, loading: false, error: '' })
      } catch (err) {
        if (!active) return
        if (tries > 1) setTimeout(() => load(tries - 1), 1000)
        else setState({ data: null, loading: false, error: err.message })
      }
    }

    load()
    return () => { active = false }
  }, [url])

  return state
}
