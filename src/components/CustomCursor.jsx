import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion()
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [cursorState, setCursorState] = useState({ visible: false, active: false, label: '' })

  useEffect(() => {
    if (prefersReducedMotion) return
    const isFinePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer) return

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
      setCursorState((prev) => (prev.visible ? prev : { ...prev, visible: true }))
    }

    const onOver = (e) => {
      const target = e.target.closest?.('[data-cursor], a, button, input, select, textarea')
      if (!target) {
        setCursorState((prev) => (prev.active || prev.label ? { ...prev, active: false, label: '' } : prev))
        return
      }
      const label = target.getAttribute('data-cursor') || ''
      setCursorState((prev) =>
        prev.active === true && prev.label === label ? prev : { ...prev, active: true, label }
      )
    }

    const onLeave = () => setCursorState({ visible: false, active: false, label: '' })

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        style={{ opacity: cursorState.visible ? 1 : 0 }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${cursorState.label ? 'is-label' : cursorState.active ? 'is-active' : ''}`}
        style={{ opacity: cursorState.visible ? 1 : 0 }}
        aria-hidden="true"
      >
        {cursorState.label ? <span className="custom-cursor-label">{cursorState.label}</span> : null}
      </div>
    </>
  )
}
