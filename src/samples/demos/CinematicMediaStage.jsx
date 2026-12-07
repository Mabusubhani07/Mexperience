import { useEffect, useRef, useState } from 'react'
import { Film, Pause, Play } from 'lucide-react'

/**
 * Production-ready Scroll-Scrubbed Commercial Cinema Stage:
 * 1. Automatically probes & loads `videoSrc` (e.g. `/media/commercials/01-sportswear.mp4`) if dropped into public/.
 * 2. Also allows instant live preview of any local `.mp4` / `.webm` commercial reel via "Load .mp4 Reel".
 * 3. Synchronizes playback to scroll position when `scrollScrub` is active (with optional Play/Pause toggle).
 * 4. Gracefully renders high-resolution studio visual with subtle camera tracking when the MP4 isn't present yet.
 */
export default function CinematicMediaStage({
  videoSrc,
  poster,
  alt,
  badge = 'COMMERCIAL FILM',
  aspect = '16/9',
  scrollScrub = true,
  expectedFile = '',
  children,
}) {
  const [localUrl, setLocalUrl] = useState(null)
  const [remoteReady, setRemoteReady] = useState(false)
  const [scrubMode, setScrubMode] = useState(scrollScrub)
  const [playing, setPlaying] = useState(!scrollScrub)
  const [progress, setProgress] = useState(0)

  const containerRef = useRef(null)
  const videoRef = useRef(null)

  const activeSrc = localUrl || (remoteReady ? videoSrc : null)

  // Probe whether the target /media/commercials/*.mp4 file exists on disk
  useEffect(() => {
    if (!videoSrc) return
    let cancelled = false
    fetch(videoSrc, { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') || ''
        if (!cancelled && res.ok && (ct.includes('video') || ct.includes('octet-stream'))) {
          setRemoteReady(true)
        }
      })
      .catch(() => {
        // File not dropped in yet — silently stay on clean poster visual
      })
    return () => {
      cancelled = true
    }
  }, [videoSrc])

  useEffect(() => {
    return () => {
      if (localUrl) URL.revokeObjectURL(localUrl)
    }
  }, [localUrl])

  // Smooth scroll-driven video scrubbing
  useEffect(() => {
    if (!activeSrc || !scrubMode) return
    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        const el = containerRef.current
        const vid = videoRef.current
        if (!el || !vid || !vid.duration || Number.isNaN(vid.duration)) return
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight || 800
        const p = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.85 + rect.height * 0.75)))
        setProgress(p)
        vid.currentTime = p * vid.duration
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [activeSrc, scrubMode])

  const togglePlay = () => {
    const vid = videoRef.current
    if (!vid) return
    if (scrubMode) {
      setScrubMode(false)
      vid.play().catch(() => {})
      setPlaying(true)
      return
    }
    if (vid.paused) {
      vid.play().catch(() => {})
      setPlaying(true)
    } else {
      vid.pause()
      setPlaying(false)
    }
  }

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (localUrl) URL.revokeObjectURL(localUrl)
    setLocalUrl(URL.createObjectURL(file))
  }

  return (
    <div ref={containerRef} className="mxd-video-stage" style={{ aspectRatio: aspect }}>
      <span className="mxd-video-badge">
        <i style={{ background: activeSrc ? '#22C55E' : '#F59E0B' }} />
        {activeSrc ? (scrubMode ? 'SCROLL-SCRUBBED FILM ACTIVE' : 'COMMERCIAL REEL PLAYING') : badge}
      </span>

      <div
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          zIndex: 5,
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem',
        }}
      >
        {activeSrc && (
          <button
            type="button"
            onClick={togglePlay}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.38rem 0.75rem',
              borderRadius: '999px',
              background: 'rgba(15, 23, 42, 0.82)',
              backdropFilter: 'blur(10px)',
              color: '#FFFFFF',
              fontSize: '0.66rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              border: '1px solid rgba(255,255,255,0.22)',
            }}
          >
            {playing && !scrubMode ? <Pause size={11} /> : <Play size={11} />}
            <span>{scrubMode ? 'Auto-Play' : playing ? 'Pause' : 'Play'}</span>
          </button>
        )}

        <label
          title={expectedFile ? `Drop ${expectedFile} into public/media/commercials/ or preview any local .mp4` : 'Load local .mp4 commercial'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.38rem 0.8rem',
            borderRadius: '999px',
            background: 'rgba(15, 23, 42, 0.82)',
            backdropFilter: 'blur(10px)',
            color: '#FFFFFF',
            fontSize: '0.66rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            border: '1px solid rgba(255,255,255,0.22)',
          }}
        >
          <Film size={12} />
          <span>{activeSrc ? 'Swap .mp4' : 'Load .mp4 Reel'}</span>
          <input type="file" accept="video/mp4,video/webm" onChange={handleFile} style={{ display: 'none' }} />
        </label>
      </div>

      {activeSrc ? (
        <video
          ref={videoRef}
          src={activeSrc}
          autoPlay={!scrubMode}
          loop
          muted
          playsInline
          preload="metadata"
          poster={poster}
        />
      ) : (
        <img
          src={poster}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            animation: 'slowKenBurns 18s ease-in-out infinite alternate',
          }}
        />
      )}

      {/* Subtle Scroll Scrub Progress Rail when video is active */}
      {activeSrc && scrubMode && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 4,
            background: 'rgba(255,255,255,0.2)',
            zIndex: 6,
          }}
        >
          <div style={{ width: `${Math.round(progress * 100)}%`, height: '100%', background: '#22C55E', transition: 'width 60ms linear' }} />
        </div>
      )}

      {children}
    </div>
  )
}
