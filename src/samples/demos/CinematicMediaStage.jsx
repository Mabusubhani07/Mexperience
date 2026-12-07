import { useEffect, useRef, useState } from 'react'
import { Film } from 'lucide-react'

/**
 * Production-ready Commercial Cinema Stage:
 * - Renders high-resolution photorealistic studio visual cleanly by default
 * - Supports instant commercial MP4/WebM playback + optional scroll-scrubbed playback
 * - Lets creative directors drop in any local licensed .mp4 commercial reel to preview live
 */
export default function CinematicMediaStage({
  poster,
  alt,
  badge = 'STUDIO CAMPAIGN',
  aspect = '16/10',
  scrollScrub = false,
  children,
}) {
  const [videoUrl, setVideoUrl] = useState(null)
  const containerRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl)
    }
  }, [videoUrl])

  useEffect(() => {
    if (!scrollScrub || !videoUrl) return
    const onScroll = () => {
      const el = containerRef.current
      const vid = videoRef.current
      if (!el || !vid || !vid.duration) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)))
      vid.currentTime = p * vid.duration
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrollScrub, videoUrl])

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (videoUrl) URL.revokeObjectURL(videoUrl)
    setVideoUrl(URL.createObjectURL(file))
  }

  return (
    <div ref={containerRef} className="mxd-video-stage" style={{ aspectRatio: aspect }}>
      <span className="mxd-video-badge">
        <i /> {videoUrl ? 'COMMERCIAL REEL PLAYING' : badge}
      </span>

      <label
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          zIndex: 4,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.38rem 0.8rem',
          borderRadius: '999px',
          background: 'rgba(15, 23, 42, 0.78)',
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
        <span>{videoUrl ? 'Swap .mp4' : 'Load .mp4 Reel'}</span>
        <input type="file" accept="video/mp4,video/webm" onChange={handleFile} style={{ display: 'none' }} />
      </label>

      {videoUrl ? (
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay={!scrollScrub}
          loop
          muted
          playsInline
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

      {children}
    </div>
  )
}
