import { useEffect, useState } from 'react'
import { FILM_IMAGE_SOURCES } from './filmRenderers'

function createAssetMap() {
  if (typeof window === 'undefined') return {}
  const map = {}
  Object.entries(FILM_IMAGE_SOURCES).forEach(([key, src]) => {
    const img = new Image()
    img.decoding = 'async'
    img.src = src
    map[key] = img
  })
  return map
}

const SHARED_ASSETS = createAssetMap()

export function useFilmAssets() {
  const [readyCount, setReadyCount] = useState(0)

  useEffect(() => {
    let alive = true
    const bump = () => {
      if (alive) setReadyCount((n) => n + 1)
    }
    const imgs = Object.values(SHARED_ASSETS)
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', bump, { once: true })
      }
    })
    return () => {
      alive = false
    }
  }, [])

  return { assets: SHARED_ASSETS, readyCount }
}
