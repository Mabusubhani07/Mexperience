import { useSyncExternalStore } from 'react'

export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {}
      const mq = window.matchMedia(query)
      if (mq.addEventListener) {
        mq.addEventListener('change', onStoreChange)
        return () => mq.removeEventListener('change', onStoreChange)
      }
      mq.addListener(onStoreChange)
      return () => mq.removeListener(onStoreChange)
    },
    () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false),
    () => false
  )
}
