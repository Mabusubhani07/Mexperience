import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Download,
  Grid2x2,
  Home,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  VolumeX,
} from 'lucide-react'
import { MOTION_REEL_CONFIG } from './designsData'

export default function Design02MotionReel({ onNavigatePath }) {
  const [scenes, setScenes] = useState(MOTION_REEL_CONFIG.scenes)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(true)
  const lastTickRef = useRef(null)

  const total = MOTION_REEL_CONFIG.totalDuration

  useEffect(() => {
    if (!playing) {
      lastTickRef.current = null
      return
    }
    let rafId = 0
    const step = (now) => {
      if (lastTickRef.current === null) lastTickRef.current = now
      const dt = (now - lastTickRef.current) / 1000
      lastTickRef.current = now
      setTime((prev) => {
        const next = prev + dt
        return next >= total ? 0 : next
      })
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [playing, total])

  const activeScene = useMemo(() => {
    return scenes.find((s) => time >= s.start && time < s.end) || scenes[scenes.length - 1]
  }, [scenes, time])

  const localProgress = Math.min(
    1,
    Math.max(0, (time - activeScene.start) / Math.max(0.1, activeScene.end - activeScene.start))
  )
  const frameNumber = Math.min(
    Math.round(total * MOTION_REEL_CONFIG.fps),
    Math.floor(time * MOTION_REEL_CONFIG.fps)
  )

  const updateSceneField = (id, key, val) => {
    setScenes((prev) => prev.map((s) => (s.id === id ? { ...s, [key]: val } : s)))
  }

  // Export clean 1920x1080 Poster PNG directly from Canvas
  const exportPosterPng = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 1920
    canvas.height = 1080
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#F5EFE6'
    ctx.fillRect(0, 0, 1920, 1080)

    // Subtle decorative terracotta framing border
    ctx.strokeStyle = 'rgba(166, 88, 48, 0.35)'
    ctx.lineWidth = 4
    ctx.strokeRect(64, 64, 1792, 952)

    ctx.fillStyle = '#A65830'
    ctx.font = '600 26px "Space Grotesk", sans-serif'
    ctx.fillText(`MEXPERIENCE STUDIO · MOTION REEL POSTER · SCENE ${activeScene.index}`, 120, 160)

    ctx.fillStyle = '#1C1815'
    ctx.font = '600 94px "Space Grotesk", sans-serif'
    ctx.fillText(activeScene.headline.slice(0, 34), 120, 440)

    ctx.fillStyle = '#5F554C'
    ctx.font = '400 38px Inter, sans-serif'
    ctx.fillText(activeScene.subcopy.slice(0, 74), 120, 535)

    ctx.fillStyle = '#1C1815'
    ctx.font = 'italic 44px "Playfair Display", Georgia, serif'
    ctx.fillText('Where Stories Become Experiences.', 120, 880)

    ctx.fillStyle = '#A65830'
    ctx.font = '500 24px "Space Grotesk", sans-serif'
    ctx.fillText('1920 × 1080 · 30 FPS · SILENT TIMING PREVIEW · BENGALURU, INDIA', 120, 940)

    const link = document.createElement('a')
    link.download = `mexperience-motion-reel-scene-${activeScene.index}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  // Compute smooth cursor motion toward scene target
  const cursorX = 20 + (activeScene.cursorTarget.x - 20) * Math.min(1, localProgress * 1.45)
  const cursorY = 78 + (activeScene.cursorTarget.y - 78) * Math.min(1, localProgress * 1.45)
  const isClicking = localProgress > 0.68 && localProgress < 0.88 && Boolean(activeScene.cursorTarget.label)

  return (
    <div className="mxd-reel-app">
      <header className="mxd-deck-bar">
        <div className="mxd-deck-bar__group">
          <button
            type="button"
            className="mxd-btn-light"
            onClick={() => onNavigatePath('/samples')}
          >
            <Grid2x2 size={14} />
            <span>Samples Gallery</span>
          </button>
          <button type="button" className="mxd-btn-light" onClick={() => onNavigatePath('/')}>
            <Home size={14} />
            <span>Main Site</span>
          </button>
        </div>

        <div className="mxd-deck-bar__counter">
          <VolumeX size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
          SILENT TIMING PREVIEW · 1920×1080 · {time.toFixed(2)}s / {total.toFixed(1)}s (F
          {String(frameNumber).padStart(3, '0')})
        </div>

        <div className="mxd-deck-bar__group">
          <button type="button" className="mxd-btn-dark" onClick={exportPosterPng}>
            <Download size={14} />
            <span>Export Poster PNG</span>
          </button>
        </div>
      </header>

      <main className="mxd-reel-layout">
        {/* Left: Live 16:9 App Motion Reel Stage + Scrubber */}
        <div className="mxd-reel-player">
          <div className="mxd-reel-canvas" role="region" aria-label="16:9 Motion reel preview">
            {/* Shared Persistent Top Brand Anchor across scenes */}
            <div className="mxd-reel-stage-nav">
              <span className="mxd-reel-logo">M · MEXPERIENCE STUDIO</span>
              <span className="mxd-reel-pill">
                SCENE {activeScene.index} / 04 · {activeScene.name}
              </span>
            </div>

            <div className="mxd-reel-stage-grid">
              <div
                className="mxd-reel-stage-copy"
                style={{
                  opacity: localProgress < 0.12 ? localProgress / 0.12 : 1,
                  transform: `translateY(${localProgress < 0.15 ? (1 - localProgress / 0.15) * 18 : 0}px)`,
                }}
              >
                <span className="mxd-reel-eyebrow">{activeScene.eyebrow}</span>
                <h2>{activeScene.headline}</h2>
                <p>{activeScene.subcopy}</p>

                {activeScene.cursorTarget.label ? (
                  <div
                    className={`mxd-reel-target-btn ${isClicking ? 'is-clicked' : ''}`}
                  >
                    {activeScene.cursorTarget.label}
                  </div>
                ) : (
                  <div className="mxd-reel-end-mark">
                    01.mabhusubhani@gmail.com · Bengaluru, India
                  </div>
                )}
              </div>

              <div className="mxd-reel-stage-visual">
                <img src={activeScene.asset} alt={activeScene.name} />
                <span className="mxd-reel-ref-tag">Credited Visual Mood Reference</span>
              </div>
            </div>

            {/* Aligned Animated Pointer */}
            {activeScene.cursorTarget.label ? (
              <div
                className={`mxd-reel-cursor ${isClicking ? 'is-pulse' : ''}`}
                style={{ left: `${cursorX}%`, top: `${cursorY}%` }}
                aria-hidden="true"
              >
                <MousePointer2 size={22} />
              </div>
            ) : null}
          </div>

          {/* Transport Controls & Scrubbable Timeline */}
          <div className="mxd-reel-transport">
            <button
              type="button"
              className="mxd-btn-dark"
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              className="mxd-btn-light"
              onClick={() => {
                setTime(0)
                setPlaying(true)
              }}
            >
              <RotateCcw size={14} />
              <span>Restart</span>
            </button>

            <input
              type="range"
              min="0"
              max={total}
              step="0.05"
              value={time}
              onChange={(e) => {
                setPlaying(false)
                setTime(Number(e.target.value))
              }}
              className="mxd-reel-scrubber"
              aria-label="Scrub motion reel timestamp"
            />
          </div>

          {/* Scene Jump Strip (Inspect 1 Frame from Every Scene) */}
          <div className="mxd-reel-scene-strip">
            {scenes.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`mxd-reel-scene-chip ${activeScene.id === s.id ? 'is-active' : ''}`}
                onClick={() => {
                  setPlaying(false)
                  setTime(s.start + 0.9)
                }}
              >
                <strong>{s.index} · {s.name}</strong>
                <span>
                  {s.start.toFixed(1)}s – {s.end.toFixed(1)}s
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Live Editable Config & Timing Table */}
        <aside className="mxd-reel-editor">
          <h3>Editable Scene Copy ({activeScene.index})</h3>
          <label>
            <span>Eyebrow</span>
            <input
              value={activeScene.eyebrow}
              onChange={(e) => updateSceneField(activeScene.id, 'eyebrow', e.target.value)}
            />
          </label>
          <label>
            <span>Main Headline</span>
            <input
              value={activeScene.headline}
              onChange={(e) => updateSceneField(activeScene.id, 'headline', e.target.value)}
            />
          </label>
          <label>
            <span>Supporting Action Copy</span>
            <textarea
              value={activeScene.subcopy}
              onChange={(e) => updateSceneField(activeScene.id, 'subcopy', e.target.value)}
            />
          </label>

          <div className="mxd-reel-table">
            <h4>Timing &amp; Silent Audio Cue Sheet</h4>
            {scenes.map((s) => (
              <div key={`cue-${s.id}`} className="mxd-reel-table__row">
                <strong>
                  {s.start.toFixed(1)}s–{s.end.toFixed(1)}s · {s.name}
                </strong>
                <span>{s.audioCue}</span>
              </div>
            ))}
          </div>
        </aside>
      </main>
    </div>
  )
}
