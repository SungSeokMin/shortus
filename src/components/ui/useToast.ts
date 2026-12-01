import { useEffect, useState } from 'react'

export function useToast(durationMs = 2400) {
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), durationMs)
    return () => clearTimeout(timer)
  }, [message, durationMs])

  return { message, show: setMessage }
}
