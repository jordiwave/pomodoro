import { useState, useCallback } from 'react'

export function useToast() {
  const [toast, setToast] = useState<{ msg: string; duration: number } | null>(null)

  const showToast = useCallback((msg: string, duration = 3000) => {
    setToast({ msg, duration })
    setTimeout(() => setToast(null), duration)
  }, [])

  return { toast, showToast }
}
