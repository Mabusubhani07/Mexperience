import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Download,
  Film,
  Image as ImageIcon,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  StepBack,
  StepForward,
  Video,
  VolumeX,
} from 'lucide-react'
import { MOTION_FILMS, MOTION_FILMS_BY_SLUG } from './filmsData'
import { renderFilmFrame } from './filmRenderers'
import { useFilmAssets } from './useFilmAssets'
import './films.css'

function SceneThumbCanvas({ film, scene, config, scenes, assets, readyCount }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const w = film.aspect.width
    const h = film.aspect.height
    const midTime = scene.start + (scene.end - scene.start) * 0.58
    ctx.save()
    ctx.scale(canvas.width / w, canvas.height / h)
    renderFilmFrame(film.slug, ctx, w, h, midTime, config, scenes, assets)
    ctx.restore()
  }, [film, scene, config, scenes, assets, readyCount])

  return (
    <canvas
      ref={ref}
      width={360}
      height={film.aspect.width === 1440 ? 288 : 202}
      style={{ width: '100%', display: 'block', background: '#05060a' }}
    />
  )
}

export default function MotionFilmStudio({ slug, onNavigatePath }) {
  const film = MOTION_FILMS_BY_SLUG[slug] || MOTION_FILMS[0]
  const { assets, readyCount } = useFilmAssets()

  const [config, setConfig] = useState(() => ({ ...film.defaultConfig }))
  const [scenes, setScenes] = useState(() => film.scenes.map((s) => ({ ...s })))
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [exportStatus, setExportStatus] = useState('')
  const [isRecording, setIsRecording] = useState(false)

  const canvasRef = useRef(null)
  const lastTickRef = useRef(null)

  const totalDuration = useMemo(() => {
    const last = scenes[scenes.length - 1]
    return last ? Number(last.end.toFixed(2)) : film.referenceDuration
  }, [scenes, film.referenceDuration])

  const activeScene = useMemo(() => {
    return scenes.find((s) => time >= s.start && time < s.end) || scenes[scenes.length - 1]
  }, [scenes, time])

  // Deterministic playback loop
  useEffect(() => {
    if (!playing || isRecording) {
      lastTickRef.current = null
      return
    }
    let rafId = 0
    const tick = (now) => {
      if (lastTickRef.current === null) lastTickRef.current = now
      const dt = ((now - lastTickRef.current) / 1000) * speed
      lastTickRef.current = now
      setTime((prev) => {
        const next = prev + dt
        return next >= totalDuration ? 0 : next
      })
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [playing, speed, totalDuration, isRecording])

  // Render exact frame at timestamp `time`
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    renderFilmFrame(
      film.slug,
      ctx,
      film.aspect.width,
      film.aspect.height,
      time,
      config,
      scenes,
      assets
    )
  }, [film, time, config, scenes, assets, readyCount])

  const updateConfig = useCallback((key, val) => {
    setConfig((prev) => ({ ...prev, [key]: val }))
  }, [])

  const updateSceneDuration = useCallback((idx, newDurRaw) => {
    const dur = Math.max(1.5, Math.min(30, Number(newDurRaw) || 3))
    setScenes((prev) => {
      const next = prev.map((s) => ({ ...s }))
      let cursor = 0
      for (let i = 0; i < next.length; i += 1) {
        const existingDur = next[i].end - next[i].start
        const useDur = i === idx ? dur : existingDur
        next[i].start = Number(cursor.toFixed(2))
        cursor += useDur
        next[i].end = Number(cursor.toFixed(2))
      }
      return next
    })
  }, [])

  const stepFrame = (dir) => {
    setPlaying(false)
    const step = 1 / film.fps
    setTime((prev) => {
      const next = prev + dir * step
      return Math.max(0, Math.min(totalDuration, Number(next.toFixed(3))))
    })
  }

  // Export crisp native-resolution PNG poster of current timestamp
  const exportPosterPng = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = `${film.slug}-poster-${time.toFixed(2)}s.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
    setExportStatus(`Exported ${film.aspect.width}×${film.aspect.height} PNG poster at ${time.toFixed(2)}s.`)
  }

  // Export Scene Contact Sheet PNG (1 frame from every scene side-by-side)
  const exportContactSheetPng = () => {
    const sheet = document.createElement('canvas')
    const cols = scenes.length
    const tileW = 640
    const tileH = film.aspect.width === 1440 ? 512 : 360
    sheet.width = cols * tileW + (cols + 1) * 24
    sheet.height = tileH + 110
    const sctx = sheet.getContext('2d')
    if (!sctx) return
    sctx.fillStyle = '#090b10'
    sctx.fillRect(0, 0, sheet.width, sheet.height)

    const off = document.createElement('canvas')
    off.width = film.aspect.width
    off.height = film.aspect.height
    const octx = off.getContext('2d')
    if (!octx) return

    scenes.forEach((sc, i) => {
      const mid = sc.start + (sc.end - sc.start) * 0.58
      renderFilmFrame(film.slug, octx, off.width, off.height, mid, config, scenes, assets)
      const dx = 24 + i * (tileW + 24)
      sctx.drawImage(off, dx, 24, tileW, tileH)
      sctx.fillStyle = '#f8fafc'
      sctx.font = '700 20px "Space Grotesk", sans-serif'
      sctx.fillText(`Scene ${sc.index}: ${sc.title}`, dx, tileH + 62)
      sctx.fillStyle = '#94a3b8'
      sctx.font = '500 16px Inter, sans-serif'
      sctx.fillText(`${sc.start.toFixed(1)}s – ${sc.end.toFixed(1)}s`, dx, tileH + 88)
    })

    const link = document.createElement('a')
    link.download = `${film.slug}-scene-contact-sheet.png`
    link.href = sheet.toDataURL('image/png')
    link.click()
    setExportStatus(`Exported ${scenes.length}-scene contact sheet PNG for transition review.`)
  }

  // Export editable JSON config & timing table
  const exportConfigJson = () => {
    const payload = {
      filmId: film.id,
      aspect: film.aspect,
      fps: film.fps,
      totalDuration,
      audioStatus: 'silent-preview-no-track-attached',
      config,
      scenes,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = `${film.slug}-timeline-config.json`
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
    setExportStatus('Downloaded editable timeline & config JSON.')
  }

  // Real-time full-timeline Video Export via Canvas MediaRecorder (MP4 if supported, else WebM)
  const renderVideoExport = () => {
    const canvas = canvasRef.current
    if (!canvas || typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      setExportStatus('Browser MediaRecorder unavailable — use PNG Poster or Contact Sheet export.')
      return
    }
    const mimeCandidates = [
      'video/mp4;codecs=avc1.42E01E',
      'video/mp4',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ]
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || ''
    if (!mimeType) {
      setExportStatus('No supported browser video codec found for direct export.')
      return
    }

    setPlaying(false)
    setIsRecording(true)
    setTime(0)

    const stream = canvas.captureStream(film.fps)
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 6_500_000 })
    const chunks = []
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data)
    }

    recorder.onstop = () => {
      const ext = mimeType.includes('mp4') ? 'mp4' : 'webm'
      const blob = new Blob(chunks, { type: mimeType })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = `${film.slug}-${film.aspect.width}x${film.aspect.height}.${ext}`
      link.href = url
      link.click()
      URL.revokeObjectURL(url)
      setIsRecording(false)
      setExportStatus(
        `Rendered silent ${ext.toUpperCase()} (${film.aspect.width}×${film.aspect.height}, ${totalDuration.toFixed(1)}s @ ${film.fps}fps).`
      )
    }

    recorder.start()
    const startMs = performance.now()
    const ctx = canvas.getContext('2d')

    const recordStep = (now) => {
      const elapsed = (now - startMs) / 1000
      if (elapsed >= totalDuration) {
        renderFilmFrame(film.slug, ctx, film.aspect.width, film.aspect.height, totalDuration, config, scenes, assets)
        setTime(totalDuration)
        recorder.stop()
        return
      }
      renderFilmFrame(film.slug, ctx, film.aspect.width, film.aspect.height, elapsed, config, scenes, assets)
      setTime(elapsed)
      setExportStatus(`Rendering full timeline: ${elapsed.toFixed(1)}s / ${totalDuration.toFixed(1)}s...`)
      requestAnimationFrame(recordStep)
    }
    requestAnimationFrame(recordStep)
  }

  const currentFrame = Math.min(Math.round(totalDuration * film.fps), Math.floor(time * film.fps))
  const totalFrames = Math.round(totalDuration * film.fps)

  return (
    <div className="mxf-page" style={{ '--mxf-accent': config.accent || film.accent }}>
      {/* Top Studio Bar */}
      <header className="mxf-topbar">
        <div className="mxf-topbar__left">
          <button
            type="button"
            className="mxf-pill"
            onClick={() => onNavigatePath('/samples')}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to M Experience Gallery</span>
          </button>
          <span className="mxf-pill" style={{ cursor: 'default', opacity: 0.85 }}>
            <Film size={13} aria-hidden="true" />
            <span>
              FILM {film.number} · {film.aspect.label} · {film.fps} FPS
            </span>
          </span>
        </div>

        <div className="mxf-topbar__right">
          <button type="button" className="mxf-pill" onClick={exportPosterPng}>
            <ImageIcon size={14} aria-hidden="true" />
            <span>Poster PNG</span>
          </button>
          <button type="button" className="mxf-pill" onClick={exportContactSheetPng}>
            <Layers size={14} aria-hidden="true" />
            <span>Scene Sheet</span>
          </button>
          <button type="button" className="mxf-pill" onClick={exportConfigJson}>
            <Download size={14} aria-hidden="true" />
            <span>Config JSON</span>
          </button>
          <button
            type="button"
            className="mxf-pill mxf-pill--accent"
            onClick={renderVideoExport}
            disabled={isRecording}
          >
            <Video size={14} aria-hidden="true" />
            <span>{isRecording ? 'Rendering...' : 'Render Video'}</span>
          </button>
        </div>
      </header>

      {/* Quick Switcher Across All 7 Cinema Motion Films */}
      <nav className="mxf-switcher" aria-label="Switch editable motion film">
        {MOTION_FILMS.map((item) => (
          <button
            key={item.slug}
            type="button"
            className={`mxf-switcher__btn ${item.slug === film.slug ? 'is-active' : ''}`}
            onClick={() => onNavigatePath(item.path)}
          >
            {item.number} · {item.title}
          </button>
        ))}
      </nav>

      <main className="mxf-shell">
        <div className="mxf-header">
          <div>
            <div className="mxf-kicker">
              <Film size={13} aria-hidden="true" />
              <span>
                EDITABLE MOTION FILM {film.number} · {film.category}
              </span>
            </div>
            <h1 className="mxf-title">{film.title}</h1>
            <p className="mxf-sub">{film.description}</p>
          </div>

          <div className="mxf-timecode">
            ACTIVE SCENE {activeScene?.index}: {activeScene?.title}
          </div>
        </div>

        {exportStatus ? (
          <div className="mxf-export-note" style={{ marginBottom: '1rem' }} role="status">
            {exportStatus}
          </div>
        ) : null}

        <div className="mxf-workspace">
          {/* Left: Cinema Viewport + Deterministic Timeline + Scene Contact Sheet */}
          <div>
            <section className="mxf-stage-card" aria-label="Cinema Viewport">
              <div className="mxf-canvas-wrap">
                <canvas
                  ref={canvasRef}
                  width={film.aspect.width}
                  height={film.aspect.height}
                  className="mxf-canvas"
                />
                <div className="mxf-silent-tag">
                  <VolumeX size={13} aria-hidden="true" />
                  <span>Silent Timing Preview · No Audio Track Attached</span>
                </div>
              </div>

              <div className="mxf-controls">
                <div className="mxf-transport">
                  <div className="mxf-transport__group">
                    <button
                      type="button"
                      className="mxf-icon-btn mxf-icon-btn--play"
                      onClick={() => setPlaying((p) => !p)}
                      disabled={isRecording}
                    >
                      {playing ? <Pause size={15} /> : <Play size={15} />}
                      <span>{playing ? 'Pause' : 'Play'}</span>
                    </button>
                    <button
                      type="button"
                      className="mxf-icon-btn"
                      onClick={() => {
                        setTime(0)
                        setPlaying(true)
                      }}
                      disabled={isRecording}
                      title="Restart from 0.00s"
                    >
                      <RotateCcw size={14} />
                    </button>
                    <button
                      type="button"
                      className="mxf-icon-btn"
                      onClick={() => stepFrame(-1)}
                      disabled={isRecording}
                      title="Previous frame"
                    >
                      <StepBack size={14} />
                      <span>-1f</span>
                    </button>
                    <button
                      type="button"
                      className="mxf-icon-btn"
                      onClick={() => stepFrame(1)}
                      disabled={isRecording}
                      title="Next frame"
                    >
                      <span>+1f</span>
                      <StepForward size={14} />
                    </button>
                  </div>

                  <div className="mxf-transport__group">
                    {[0.5, 1, 1.5, 2].map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        className="mxf-icon-btn"
                        style={
                          speed === sp
                            ? { borderColor: config.accent || film.accent, background: 'rgba(255,255,255,0.14)' }
                            : undefined
                        }
                        onClick={() => setSpeed(sp)}
                      >
                        {sp}×
                      </button>
                    ))}
                    <span className="mxf-timecode">
                      {time.toFixed(2)}s / {totalDuration.toFixed(2)}s · F{currentFrame}/{totalFrames}
                    </span>
                  </div>
                </div>

                {/* Scrubbable Timeline & Clickable Scene Blocks */}
                <div className="mxf-timeline">
                  <input
                    type="range"
                    min={0}
                    max={totalDuration}
                    step={0.01}
                    value={Math.min(totalDuration, time)}
                    onChange={(e) => {
                      setPlaying(false)
                      setTime(Number(e.target.value))
                    }}
                    className="mxf-scrubber"
                    aria-label="Inspect film timestamp"
                  />
                  <div className="mxf-scene-bars">
                    {scenes.map((sc) => {
                      const pct = ((sc.end - sc.start) / Math.max(0.1, totalDuration)) * 100
                      const isAct = activeScene?.id === sc.id
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          style={{ width: `${pct}%` }}
                          className={`mxf-scene-bar ${isAct ? 'is-active' : ''}`}
                          onClick={() => {
                            setTime(sc.start + 0.05)
                          }}
                          title={`Jump to Scene ${sc.index}: ${sc.title} (${sc.start}s–${sc.end}s)`}
                        >
                          {sc.index} · {sc.title}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* Scene Contact Sheet: Preview One Frame From Every Scene */}
            <section className="mxf-contact-sheet" aria-label="Scene Frame Preview Sheet">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div>
                  <strong style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.96rem' }}>
                    Scene Frame Inspection Strip
                  </strong>
                  <span style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(203,213,225,0.72)' }}>
                    Live preview frame from every scene — click any frame to inspect that beat or transition.
                  </span>
                </div>
                <button type="button" className="mxf-pill" onClick={exportContactSheetPng}>
                  <Download size={13} />
                  <span>Save Contact Sheet PNG</span>
                </button>
              </div>

              <div className="mxf-contact-grid">
                {scenes.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    className={`mxf-contact-item ${activeScene?.id === sc.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setPlaying(false)
                      setTime(sc.start + (sc.end - sc.start) * 0.58)
                    }}
                  >
                    <SceneThumbCanvas
                      film={film}
                      scene={sc}
                      config={config}
                      scenes={scenes}
                      assets={assets}
                      readyCount={readyCount}
                    />
                    <div className="mxf-contact-meta">
                      <strong>
                        {sc.index} · {sc.title}
                      </strong>
                      <span>
                        {sc.start.toFixed(1)}s → {sc.end.toFixed(1)}s
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Live Editable Config Drawer */}
          <aside className="mxf-sidebar" aria-label="Editable Film Configuration">
            <h3>
              <Sliders size={16} aria-hidden="true" />
              <span>Editable Content &amp; Brand Rules</span>
            </h3>

            <div className="mxf-field">
              <label htmlFor="mxf-brand">Brand Mark / Wordmark</label>
              <input
                id="mxf-brand"
                className="mxf-input"
                value={config.brandMark || ''}
                onChange={(e) => updateConfig('brandMark', e.target.value)}
              />
            </div>

            <div className="mxf-field">
              <label htmlFor="mxf-headline">Primary Opening Headline</label>
              <input
                id="mxf-headline"
                className="mxf-input"
                value={config.heroHeadline || ''}
                onChange={(e) => updateConfig('heroHeadline', e.target.value)}
              />
            </div>

            <div className="mxf-field">
              <label htmlFor="mxf-closing">Closing Lockup Line</label>
              <input
                id="mxf-closing"
                className="mxf-input"
                value={config.closingTitle || ''}
                onChange={(e) => updateConfig('closingTitle', e.target.value)}
              />
            </div>

            {/* Film-specific editable data fields */}
            {config.invoiceAmount !== undefined ? (
              <div className="mxf-field">
                <label htmlFor="mxf-inv">Invoice Amount (INR ₹)</label>
                <input
                  id="mxf-inv"
                  className="mxf-input"
                  value={config.invoiceAmount}
                  onChange={(e) => updateConfig('invoiceAmount', e.target.value)}
                />
              </div>
            ) : null}

            {config.taskPrice !== undefined ? (
              <div className="mxf-field">
                <label htmlFor="mxf-task-price">Booking Rate (INR ₹)</label>
                <input
                  id="mxf-task-price"
                  className="mxf-input"
                  value={config.taskPrice}
                  onChange={(e) => updateConfig('taskPrice', e.target.value)}
                />
              </div>
            ) : null}

            {config.year1 !== undefined ? (
              <div className="mxf-field">
                <label htmlFor="mxf-y1">Opening Milestone Year &amp; Place</label>
                <input
                  id="mxf-y1"
                  className="mxf-input"
                  value={config.place1}
                  onChange={(e) => updateConfig('place1', e.target.value)}
                />
              </div>
            ) : null}

            <div className="mxf-field">
              <label>Brand Palette Overrides</label>
              <div className="mxf-color-row">
                <label className="mxf-color-box">
                  <input
                    type="color"
                    value={config.accent || film.accent}
                    onChange={(e) => updateConfig('accent', e.target.value)}
                  />
                  <span>Accent</span>
                </label>
                <label className="mxf-color-box">
                  <input
                    type="color"
                    value={config.secondary || film.secondary}
                    onChange={(e) => updateConfig('secondary', e.target.value)}
                  />
                  <span>Sub</span>
                </label>
                <label className="mxf-color-box">
                  <input
                    type="color"
                    value={config.bg || film.bg}
                    onChange={(e) => updateConfig('bg', e.target.value)}
                  />
                  <span>Stage</span>
                </label>
              </div>
            </div>

            <div className="mxf-field">
              <label>Editable Scene Durations (Seconds)</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {scenes.map((sc, idx) => (
                  <div
                    key={sc.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      fontSize: '0.78rem',
                    }}
                  >
                    <span style={{ color: 'rgba(226,232,240,0.82)' }}>
                      {sc.index} · {sc.title.slice(0, 18)}
                    </span>
                    <input
                      type="number"
                      min={1.5}
                      max={30}
                      step={0.5}
                      className="mxf-input"
                      style={{ width: '74px', padding: '0.32rem 0.5rem' }}
                      value={Number((sc.end - sc.start).toFixed(1))}
                      onChange={(e) => updateSceneDuration(idx, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="mxf-pill"
              onClick={() => {
                setConfig({ ...film.defaultConfig })
                setScenes(film.scenes.map((s) => ({ ...s })))
              }}
              style={{ justifyContent: 'center' }}
            >
              <RotateCcw size={13} />
              <span>Reset Approved Defaults</span>
            </button>
          </aside>
        </div>

        {/* Full Shot & Timing Table */}
        <section className="mxf-section-box" aria-label="Shot Timing Table">
          <h2 style={{ margin: 0, fontFamily: '"Space Grotesk", sans-serif', fontSize: '1.2rem' }}>
            Approved Timing &amp; Shot Table ({totalDuration.toFixed(1)}s · Reference {film.referenceDuration}s)
          </h2>
          <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: 'rgba(203,213,225,0.74)' }}>
            Click any scene row to scrub directly to that shot. Music and SFX cues are marked for production licensing; playback is an honest silent preview until licensed audio is attached.
          </p>

          <div className="mxf-table-wrap">
            <table className="mxf-table">
              <thead>
                <tr>
                  <th>Scene</th>
                  <th>Timing</th>
                  <th>Entrance &amp; Hold</th>
                  <th>Visible Action &amp; Transition</th>
                  <th>On-Screen Copy &amp; Assets</th>
                  <th>Sound Cue Slot</th>
                </tr>
              </thead>
              <tbody>
                {scenes.map((sc) => (
                  <tr
                    key={sc.id}
                    className={activeScene?.id === sc.id ? 'is-active' : ''}
                    onClick={() => {
                      setTime(sc.start + 0.05)
                    }}
                  >
                    <td>
                      <strong>
                        {sc.index} · {sc.title}
                      </strong>
                    </td>
                    <td style={{ whiteSpace: 'nowrap', fontFamily: '"Space Grotesk", monospace' }}>
                      {sc.start.toFixed(1)}s – {sc.end.toFixed(1)}s
                    </td>
                    <td>
                      <div>{sc.entrance}</div>
                      <div style={{ color: 'rgba(148,163,184,0.85)', marginTop: '0.2rem' }}>Hold: {sc.hold}</div>
                    </td>
                    <td>
                      <div>{sc.action}</div>
                      <div style={{ color: 'rgba(148,163,184,0.85)', marginTop: '0.2rem' }}>→ {sc.transition}</div>
                    </td>
                    <td>
                      <div>{sc.copy}</div>
                      <div style={{ color: 'rgba(148,163,184,0.85)', marginTop: '0.2rem' }}>{sc.assets}</div>
                    </td>
                    <td style={{ color: '#fde68a' }}>{sc.soundCue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* QA Review & Missing Client Inputs Checklist */}
        <div className="mxf-audit-grid">
          <section className="mxf-section-box" style={{ marginTop: 0 }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: '"Space Grotesk", sans-serif' }}>
              <CheckCircle2 size={18} style={{ color: '#10b981' }} />
              <span>Cinematography &amp; Silent Playback QA Review</span>
            </h3>
            <ul className="mxf-list">
              {film.qaChecks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
          </section>

          <section className="mxf-section-box" style={{ marginTop: 0 }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: '"Space Grotesk", sans-serif' }}>
              <AlertCircle size={18} style={{ color: '#f59e0b' }} />
              <span>Optional Client Inputs / Substitutes Noted</span>
            </h3>
            <ul className="mxf-list">
              {film.missingInputs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}
