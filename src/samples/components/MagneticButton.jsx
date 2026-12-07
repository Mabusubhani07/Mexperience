import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  as = 'button',
  ...props
}) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 })

  const handleMove = (e) => {
    if (prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength
    x.set(dx)
    y.set(dy)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Tag = as === 'a' ? motion.a : motion.button

  return (
    <Tag
      ref={ref}
      className={`mxs-magnetic ${className}`}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      {children}
    </Tag>
  )
}
