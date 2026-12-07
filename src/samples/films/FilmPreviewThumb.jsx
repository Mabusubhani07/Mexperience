import { useEffect, useRef } from 'react'
import { renderFilmFrame } from './filmRenderers'
import { useFilmAssets } from './useFilmAssets'

export default function FilmPreviewThumb({ film, active = false }) {
  const canvasRef = useRef(null)
  const { assets, readyCount } = useFilmAssets()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !film) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const w = film.aspect.width
    const h = film.aspect.height
    const total = film.scenes[film.scenes.length - 1]?.end || film.referenceDuration

    // Render crisp representative frame immediately, then animate smoothly when hovered/active
    const drawAt = (sec) => {
      ctx.save()
      ctx.scale(canvas.width / w, canvas.height / h)
      renderFilmFrame(film.slug, ctx, w, h, sec, film.defaultConfig, film.scenes, assets)
      ctx.restore()
    }

    if (!active) {
      drawAt(total * 0.42)
      return
    }

    let rafId = 0
    let startMs = performance.now()
    const loop = (now) => {
      const elapsed = ((now - startMs) / 1000) * 1.45
      drawAt(elapsed % total)
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [film, active, assets, readyCount])

  return (
    <canvas
      ref={canvasRef}
      width={640}
      height={film.aspect.width === 1440 ? 512 : 360}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
      }}
      aria-label={`${film.title} live preview`}
    />
  )
}
