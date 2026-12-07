import { useEffect, useRef, useState } from 'react'
import { Minus, Plus } from 'lucide-react'

/**
 * Interactive 60fps Spherical Fisheye Lens Grid (matching the reference eyewear sphere motion).
 * - Subtle topographic contour-line canvas
 * - Toggle between Zoomed-Out Circular Fisheye Sphere (-) and Zoomed-In Interactive Grid (+)
 * - Smooth spring drag-to-pan & pointer-reactive radial fisheye magnification
 * - Top-right pill filter bar + bottom-center zoom controls
 */
export default function FisheyeLensGrid({
  items = [],
  categories = ['All'],
  title = 'Explore the Collection',
  subtitle = 'Drag or glide across the sphere. Toggle zoom to inspect pieces up close.',
  accent = '#0F172A',
  bg = '#F9FAFB',
  initialSphere = true,
  onSelectItem,
}) {
  const [activeCat, setActiveCat] = useState('All')
  const [sphereMode, setSphereMode] = useState(initialSphere)
  const [hoveredId, setHoveredId] = useState(null)

  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const panTargetRef = useRef({ x: 0, y: 0 })
  const panCurrRef = useRef({ x: 0, y: 0 })
  const mouseRef = useRef({ x: 0, y: 0, active: false })
  const dragRef = useRef({ down: false, startX: 0, startY: 0, baseX: 0, baseY: 0, moved: false })

  // Tile items into a rich 5x5 = 25-node spherical lattice so the globe silhouette is lush & authentic
  const filtered = activeCat === 'All' ? items : items.filter((it) => it.category === activeCat)
  const baseList = filtered.length > 0 ? filtered : items

  const gridCount = sphereMode ? 25 : Math.min(15, Math.max(baseList.length, 9))
  const cols = sphereMode ? 5 : 5
  const tiledItems = Array.from({ length: gridCount }, (_, idx) => {
    const src = baseList[idx % baseList.length]
    return {
      ...src,
      uid: `${src.id}-${idx}`,
      col: idx % cols,
      row: Math.floor(idx / cols),
      rowsTotal: Math.ceil(gridCount / cols),
    }
  })

  useEffect(() => {
    panTargetRef.current = { x: 0, y: 0 }
  }, [sphereMode, activeCat])

  useEffect(() => {
    let rafId = 0
    const tick = () => {
      rafId = requestAnimationFrame(tick)
      const stage = stageRef.current
      if (!stage) return

      const rect = stage.getBoundingClientRect()
      const cx = rect.width / 2
      const cy = rect.height / 2

      // Smooth spring pan
      panCurrRef.current.x += (panTargetRef.current.x - panCurrRef.current.x) * 0.1
      panCurrRef.current.y += (panTargetRef.current.y - panCurrRef.current.y) * 0.1

      const px = panCurrRef.current.x
      const py = panCurrRef.current.y

      // Focus point tracks cursor subtly when hovering
      const focusX = mouseRef.current.active ? cx + (mouseRef.current.x - cx) * 0.42 : cx
      const focusY = mouseRef.current.active ? cy + (mouseRef.current.y - cy) * 0.42 : cy

      const spacingX = sphereMode ? Math.min(132, rect.width / 5.4) : Math.min(235, rect.width / 4.2)
      const spacingY = sphereMode ? Math.min(108, rect.height / 5.2) : Math.min(205, rect.height / 2.8)
      const maxRadius = sphereMode ? Math.min(rect.width, rect.height) * 0.47 : Math.max(rect.width, rect.height) * 0.8

      const nodes = cardRefs.current
      for (let i = 0; i < tiledItems.length; i += 1) {
        const el = nodes[i]
        if (!el) continue
        const item = tiledItems[i]
        const rawX = (item.col - (cols - 1) / 2) * spacingX + px
        const rawY = (item.row - (item.rowsTotal - 1) / 2) * spacingY + py

        const absX = cx + rawX
        const absY = cy + rawY
        const dx = absX - focusX
        const dy = absY - focusY
        const dist = Math.hypot(dx, dy)
        const norm = Math.min(1.25, dist / Math.max(1, maxRadius))

        if (sphereMode) {
          // Spherical fisheye curve: center bulges forward, outer rim curves smoothly inward & shrinks
          const bulge = Math.cos(Math.min(1, norm) * (Math.PI / 2))
          const scale = 0.28 + bulge * 0.98
          const pull = 1 - Math.pow(Math.min(1, norm), 2.1) * 0.28
          const finalX = rawX * pull
          const finalY = rawY * pull
          const opacity = norm > 1.06 ? 0 : Math.max(0.08, Math.pow(bulge, 0.72))
          const zIdx = Math.round(bulge * 40)

          el.style.transform = `translate3d(${finalX}px, ${finalY}px, 0) scale(${scale.toFixed(3)})`
          el.style.opacity = opacity.toFixed(3)
          el.style.zIndex = String(zIdx)
        } else {
          // Zoomed-in crisp flat/subtle lens magnification under pointer
          const hoverBoost = Math.max(0, 1 - dist / 240) * 0.14
          const scale = 1 + hoverBoost
          el.style.transform = `translate3d(${rawX}px, ${rawY}px, 0) scale(${scale.toFixed(3)})`
          el.style.opacity = '1'
          el.style.zIndex = String(Math.round(10 + hoverBoost * 100))
        }
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [sphereMode, tiledItems, cols])

  const handlePointerDown = (e) => {
    dragRef.current = {
      down: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: panTargetRef.current.x,
      baseY: panTargetRef.current.y,
      moved: false,
    }
  }

  const handlePointerMove = (e) => {
    const stage = stageRef.current
    if (stage) {
      const r = stage.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top, active: true }
    }
    if (!dragRef.current.down) return
    const dx = e.clientX - dragRef.current.startX
    const dy = e.clientY - dragRef.current.startY
    if (Math.hypot(dx, dy) > 6) dragRef.current.moved = true
    const limit = sphereMode ? 180 : 320
    panTargetRef.current = {
      x: Math.max(-limit, Math.min(limit, dragRef.current.baseX + dx)),
      y: Math.max(-limit, Math.min(limit, dragRef.current.baseY + dy)),
    }
  }

  const handlePointerUp = () => {
    dragRef.current.down = false
  }

  const hoveredItem = tiledItems.find((it) => it.uid === hoveredId)

  return (
    <section className="mx-fisheye" style={{ backgroundColor: bg, '--fe-accent': accent }}>
      {/* Topographic Subtle Contour Background SVG */}
      <svg className="mx-fisheye__topo" viewBox="0 0 1200 720" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-80 140 C 180 60, 340 240, 620 180 C 890 120, 1020 40, 1280 140" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1.2" />
        <path d="M-80 260 C 210 170, 390 360, 660 280 C 920 200, 1040 130, 1280 250" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1.2" />
        <path d="M-80 410 C 220 310, 420 510, 690 420 C 950 340, 1080 290, 1280 400" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1.2" />
        <path d="M-80 560 C 240 480, 440 650, 740 560 C 980 490, 1110 470, 1280 570" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1.2" />
        <ellipse cx="600" cy="360" rx="340" ry="260" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1.2" />
        <ellipse cx="600" cy="360" rx="460" ry="340" stroke="currentColor" strokeOpacity="0.035" strokeWidth="1.2" />
      </svg>

      {/* Top Bar: Title Left + Reference Pill Filter Bar Right */}
      <div className="mx-fisheye__header">
        <div>
          <span className="mxd-kicker" style={{ color: accent }}>INTERACTIVE SPHERICAL LENS</span>
          <h2 className="mx-fisheye__title">{title}</h2>
          <p className="mx-fisheye__sub">{subtitle}</p>
        </div>

        <div className="mx-fisheye__filters" role="tablist" aria-label="Filter spherical lens items">
          <button
            type="button"
            className="mx-fisheye__zoom-mini"
            onClick={() => setSphereMode((s) => !s)}
            aria-label={sphereMode ? 'Zoom in to flat grid' : 'Zoom out to spherical lens'}
            title={sphereMode ? 'Zoom In (+)' : 'Sphere View (-)'}
          >
            {sphereMode ? <Plus size={14} /> : <Minus size={14} />}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCat === cat}
              className={`mx-fisheye__pill ${activeCat === cat ? 'is-active' : ''}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 60fps Fisheye Canvas */}
      <div
        ref={stageRef}
        className={`mx-fisheye__stage ${sphereMode ? 'is-sphere' : 'is-grid'}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          dragRef.current.down = false
          mouseRef.current.active = false
          setHoveredId(null)
        }}
      >
        {tiledItems.map((item, idx) => {
          const isHovered = hoveredId === item.uid
          return (
            <button
              key={item.uid}
              ref={(el) => {
                cardRefs.current[idx] = el
              }}
              type="button"
              className={`mx-fisheye__node ${isHovered ? 'is-hovered' : ''}`}
              onMouseEnter={() => setHoveredId(item.uid)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => {
                if (dragRef.current.moved) return
                if (sphereMode && onSelectItem) {
                  onSelectItem(item)
                } else if (onSelectItem) {
                  onSelectItem(item)
                }
              }}
            >
              <div className="mx-fisheye__thumb">
                <img src={item.image} alt={item.title} draggable={false} />
              </div>
              <div className="mx-fisheye__meta">
                <strong>{item.title}</strong>
                <span>{item.priceLabel}</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Bottom Floating Status + Centered Reference Zoom Button */}
      <div className="mx-fisheye__footer">
        <span className="mx-fisheye__readout">
          {hoveredItem ? `${hoveredItem.title} · ${hoveredItem.priceLabel}` : 'Drag to pan · Click any piece to inspect'}
        </span>

        <button
          type="button"
          className="mx-fisheye__toggle-fab"
          onClick={() => setSphereMode((s) => !s)}
          aria-label={sphereMode ? 'Zoom in to detailed grid' : 'Zoom out to spherical globe'}
        >
          {sphereMode ? <Plus size={16} /> : <Minus size={16} />}
          <span>{sphereMode ? 'Zoom In' : 'Sphere View'}</span>
        </button>
      </div>
    </section>
  )
}
