import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Radio, Volume2 } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const SCHEDULE = {
  'Day 01': [
    { time: '19:30', artist: 'KAVYA // SYNTH', stage: 'NEON MONOLITH', genre: 'Ambient Modular' },
    { time: '21:00', artist: 'ORBITAL PULSE', stage: 'MAIN FREQUENCY', genre: 'Melodic Techno' },
    { time: '22:45', artist: 'NEEL & THE VOID', stage: 'MAIN FREQUENCY', genre: 'Audio-Visual Live' },
  ],
  'Day 02': [
    { time: '19:00', artist: 'SOLARIS ECHO', stage: 'PRISM DOME', genre: 'Downtempo Electronica' },
    { time: '21:15', artist: 'VORTEX 909', stage: 'MAIN FREQUENCY', genre: 'Acid & Breakbeat' },
    { time: '23:30', artist: 'AURA SYNDICATE', stage: 'MAIN FREQUENCY', genre: 'Future Bass Live' },
  ],
  'Day 03': [
    { time: '18:30', artist: 'MONSOON DRIFT', stage: 'PRISM DOME', genre: 'Classical x Synth' },
    { time: '20:30', artist: 'CYBER RAGA', stage: 'NEON MONOLITH', genre: 'Hybrid Live Set' },
    { time: '22:30', artist: 'ZERO HORIZON', stage: 'MAIN FREQUENCY', genre: 'Closing AV Finale' },
  ],
}

export default function Exp07Frequency({ onNavigatePath }) {
  const experience = getExperienceBySlug('frequency')
  const canvasRef = useRef(null)
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [activeDay, setActiveDay] = useState('Day 01')
  const [countdown, setCountdown] = useState({ d: 42, h: 14, m: 36, s: 18 })

  // Live Festival Countdown
  useEffect(() => {
    const target = Date.now() + 42 * 86400000 + 14 * 3600000 + 36 * 60000
    const tick = () => {
      const diff = Math.max(0, target - Date.now())
      setCountdown({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      })
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  // Web Audio API Live Synth + AnalyserNode
  const stopAudio = () => {
    const a = audioRef.current
    if (!a) return
    window.clearInterval(a.intervalId)
    try {
      a.ctx.close()
    } catch {
      // ignore
    }
    audioRef.current = null
    setPlaying(false)
  }

  const toggleAudio = () => {
    if (playing) {
      stopAudio()
      return
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const analyser = ctx.createAnalyser()
    analyser.fftSize = 128
    const master = ctx.createGain()
    master.gain.value = 0.14
    master.connect(analyser)
    analyser.connect(ctx.destination)

    const notes = [110, 130.81, 164.81, 196, 220, 196, 164.81, 146.83]
    let step = 0

    const triggerPulse = () => {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const sub = ctx.createOscillator()
      const env = ctx.createGain()

      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(notes[step % notes.length], now)
      sub.type = 'sine'
      sub.frequency.setValueAtTime(55, now)

      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(1400, now)
      filter.frequency.exponentialRampToValueAtTime(240, now + 0.34)

      env.gain.setValueAtTime(0.001, now)
      env.gain.exponentialRampToValueAtTime(0.45, now + 0.03)
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.38)

      osc.connect(filter)
      sub.connect(filter)
      filter.connect(env)
      env.connect(master)

      osc.start(now)
      sub.start(now)
      osc.stop(now + 0.4)
      sub.stop(now + 0.4)
      step += 1
    }

    triggerPulse()
    const intervalId = window.setInterval(triggerPulse, 390)
    audioRef.current = { ctx, analyser, intervalId }
    setPlaying(true)
  }

  useEffect(() => () => stopAudio(), [])

  // Audio-Reactive Neon Wave Visualizer Canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = (canvas.width = canvas.offsetWidth)
    let h = (canvas.height = canvas.offsetHeight)
    const onResize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', onResize)

    const dataArr = new Uint8Array(64)
    let rafId = 0
    let t = 0

    const draw = () => {
      rafId = requestAnimationFrame(draw)
      t += 0.035
      ctx.fillStyle = 'rgba(9, 7, 20, 0.28)'
      ctx.fillRect(0, 0, w, h)

      const analyser = audioRef.current?.analyser
      if (analyser) {
        analyser.getByteFrequencyData(dataArr)
      } else {
        for (let i = 0; i < dataArr.length; i += 1) {
          dataArr[i] = Math.floor((Math.sin(t * 1.4 + i * 0.35) * 0.5 + 0.5) * 145 + 35)
        }
      }

      const bars = 48
      const barW = w / bars
      for (let i = 0; i < bars; i += 1) {
        const val = dataArr[i] / 255
        const bh = Math.max(8, val * h * 0.72)
        const grad = ctx.createLinearGradient(0, h, 0, h - bh)
        grad.addColorStop(0, '#FF2E93')
        grad.addColorStop(0.55, '#8A4FFF')
        grad.addColorStop(1, '#00F0FF')
        ctx.fillStyle = grad
        ctx.fillRect(i * barW + 3, h - bh, Math.max(2, barW - 6), bh)
      }

      // Glowing harmonic sine wave
      ctx.beginPath()
      for (let x = 0; x <= w; x += 12) {
        const amp = (dataArr[Math.floor((x / w) * 32)] / 255) * 58 + 14
        const y = h * 0.42 + Math.sin(x * 0.014 + t * 2) * amp
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = '#00F0FF'
      ctx.lineWidth = 2.2
      ctx.stroke()
    }
    draw()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath}>
      <div className="mxs-exp07">
        <section className="mxs-exp07__hero">
          <canvas ref={canvasRef} className="mxs-exp07__visualizer" />
          <div className="mxs-container mxs-exp07__hero-inner">
            <span className="mxs-exp07__kicker">
              <Radio size={14} /> FUTURE SOUND FESTIVAL · BENGALURU EDITION 2026
            </span>
            <h1 className="mxs-exp07__title">FREQUENCY</h1>
            <p className="mxs-exp07__lead">
              Three nights of spatial audio, modular synthesizers, and kinetic light architecture.
              Launch the live Web Audio synthesizer to drive the frequency stage.
            </p>

            <div className="mxs-exp07__actions">
              <button
                type="button"
                className={`mxs-exp07__play-btn ${playing ? 'is-live' : ''}`}
                onClick={toggleAudio}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
                <span>{playing ? 'Stop Live Synth' : 'Play Audio-Reactive Synth'}</span>
                <Volume2 size={15} />
              </button>
            </div>

            {/* Animated Festival Countdown */}
            <div className="mxs-exp07__countdown" aria-label="Festival countdown">
              {[
                { label: 'DAYS', val: countdown.d },
                { label: 'HOURS', val: countdown.h },
                { label: 'MIN', val: countdown.m },
                { label: 'SEC', val: countdown.s },
              ].map((unit) => (
                <div key={unit.label} className="mxs-exp07__count-box">
                  <strong>{String(unit.val).padStart(2, '0')}</strong>
                  <span>{unit.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Schedule */}
        <section className="mxs-exp07__schedule">
          <div className="mxs-container">
            <div className="mxs-exp07__sched-head">
              <h2>Interactive Lineup &amp; Schedule</h2>
              <div className="mxs-exp07__day-tabs">
                {Object.keys(SCHEDULE).map((day) => (
                  <button
                    key={day}
                    type="button"
                    className={`mxs-exp07__day-btn ${activeDay === day ? 'is-active' : ''}`}
                    onClick={() => setActiveDay(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="mxs-exp07__slots">
              {SCHEDULE[activeDay].map((slot) => (
                <div key={`${activeDay}-${slot.time}`} className="mxs-exp07__slot">
                  <span className="mxs-exp07__time">{slot.time}</span>
                  <div>
                    <strong>{slot.artist}</strong>
                    <span>{slot.genre}</span>
                  </div>
                  <span className="mxs-exp07__stage-pill">{slot.stage}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </ExperienceShell>
  )
}
