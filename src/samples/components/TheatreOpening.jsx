import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Synthesizes a subtle, warm orchestral theatre chord using Web Audio API
 * when the user enables sound—zero external MP3 dependencies.
 */
function createTheatreAmbience() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return null
  const ctx = new AudioCtx()
  const master = ctx.createGain()
  master.gain.setValueAtTime(0.0001, ctx.currentTime)
  master.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 1.4)
  master.connect(ctx.destination)

  const freqs = [110, 164.81, 220, 329.63, 440]
  const oscs = freqs.map((f, idx) => {
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle'
    osc.frequency.setValueAtTime(f, ctx.currentTime)
    g.gain.setValueAtTime(idx < 2 ? 0.28 : 0.11, ctx.currentTime)
    osc.connect(g)
    g.connect(master)
    osc.start()
    return osc
  })

  return {
    stop: () => {
      try {
        master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5)
        window.setTimeout(() => {
          oscs.forEach((o) => {
            try {
              o.stop()
            } catch {
              // ignore already stopped
            }
          })
          ctx.close().catch(() => {})
        }, 550)
      } catch {
        // ignore audio cleanup error
      }
    },
  }
}

export default function TheatreOpening({ onComplete }) {
  const prefersReduced = useReducedMotion()
  const [stage, setStage] = useState(prefersReduced ? 'reveal' : 'dark')
  const [soundOn, setSoundOn] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (prefersReduced) {
      const t = window.setTimeout(onComplete, 900)
      return () => window.clearTimeout(t)
    }

    const t1 = window.setTimeout(() => setStage('spotlight'), 380)
    const t2 = window.setTimeout(() => setStage('parting'), 1450)
    const t3 = window.setTimeout(() => setStage('reveal'), 2900)
    const t4 = window.setTimeout(() => onComplete(), 4400)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
    }
  }, [onComplete, prefersReduced])

  useEffect(() => {
    return () => {
      audioRef.current?.stop()
      audioRef.current = null
    }
  }, [])

  const toggleSound = () => {
    if (soundOn) {
      audioRef.current?.stop()
      audioRef.current = null
      setSoundOn(false)
    } else {
      const amb = createTheatreAmbience()
      if (amb) {
        audioRef.current = amb
        setSoundOn(true)
      }
    }
  }

  const isLit = stage !== 'dark'
  const isParting = stage === 'parting' || stage === 'reveal'

  return (
    <motion.div
      className="mxs-theatre"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.85, ease: [0.19, 1, 0.22, 1] } }}
      role="dialog"
      aria-label="M Experience Studio theatrical opening"
    >
      {/* Top Valance Pelmet */}
      <div className="mxs-theatre__valance" aria-hidden="true" />

      {/* Center Stage Reveal Branding behind the curtains */}
      <motion.div
        className="mxs-theatre__stage-brand"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{
          opacity: isParting ? 1 : 0,
          scale: isParting ? 1 : 0.94,
        }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.19, 1, 0.22, 1] }}
      >
        <span className="mxs-theatre__kicker">Presents · Interactive Experience Gallery</span>
        <h1 className="mxs-theatre__title">
          M <span className="mxs-serif-italic">Experience</span> Studio
        </h1>
        <p className="mxs-theatre__sub">Ten Digital Worlds. One Curated Stage.</p>
      </motion.div>

      {/* Twin Sweeping Cinema Spotlights */}
      <div
        className={`mxs-theatre__spot mxs-theatre__spot--left ${isLit ? 'is-lit' : ''}`}
        aria-hidden="true"
      />
      <div
        className={`mxs-theatre__spot mxs-theatre__spot--right ${isLit ? 'is-lit' : ''}`}
        aria-hidden="true"
      />

      {/* Realistic Pleated Velvet Theatre Curtains */}
      <motion.div
        className="mxs-curtain mxs-curtain--left"
        initial={{ x: '0%', scaleX: 1, skewX: 0 }}
        animate={
          isParting
            ? { x: '-96%', scaleX: 0.68, skewX: -4 }
            : { x: '0%', scaleX: 1, skewX: 0 }
        }
        transition={{ duration: 1.85, ease: [0.65, 0, 0.2, 1] }}
        aria-hidden="true"
      >
        <div className="mxs-curtain__folds" />
        <div className="mxs-curtain__trim" />
      </motion.div>

      <motion.div
        className="mxs-curtain mxs-curtain--right"
        initial={{ x: '0%', scaleX: 1, skewX: 0 }}
        animate={
          isParting
            ? { x: '96%', scaleX: 0.68, skewX: 4 }
            : { x: '0%', scaleX: 1, skewX: 0 }
        }
        transition={{ duration: 1.85, ease: [0.65, 0, 0.2, 1] }}
        aria-hidden="true"
      >
        <div className="mxs-curtain__folds" />
        <div className="mxs-curtain__trim" />
      </motion.div>

      {/* Atmospheric Audio Toggle & Skip Controls */}
      <div className="mxs-theatre__controls">
        <button
          type="button"
          className="mxs-chrome-pill"
          onClick={toggleSound}
          aria-pressed={soundOn}
        >
          {soundOn ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
          <span>{soundOn ? 'Sound On' : 'Enable Theatre Sound'}</span>
        </button>

        <button type="button" className="mxs-chrome-pill" onClick={onComplete}>
          Skip Opening →
        </button>
      </div>
    </motion.div>
  )
}
