// Deterministic timestamp-driven cinematography renderers for all 7 editable films.
// Every film renders cleanly at any timestamp `t` (seconds) with zero hidden mutable animation state.

export const FILM_IMAGE_SOURCES = {
  hypercar: '/media/demos/hypercar-studio.jpg',
  campus: '/media/demos/design-campus.jpg',
  athlete: '/media/demos/fitness-athlete.jpg',
  horizon: '/media/demos/travel-horizon.jpg',
  arena: '/media/demos/concert-arena.jpg',
  resort: '/media/demos/luxury-resort.jpg',
  diamond: '/media/demos/diamond-solitaire.jpg',
  dining: '/media/demos/gourmet-dining.jpg',
  villa: '/media/demos/modern-villa.jpg',
  fashion: '/media/demos/fashion-lookbook.jpg',
  gala: '/media/demos/gala-conservatory.jpg',
  perfume: '/media/demos/prod-perfume.jpg',
}

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const invLerp = (a, b, v) => clamp((v - a) / Math.max(0.0001, b - a))
export const easeOutCubic = (t) => 1 - (1 - clamp(t)) ** 3
export const easeInOutCubic = (t) => {
  const x = clamp(t)
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}
export const easeOutQuart = (t) => 1 - (1 - clamp(t)) ** 4
export const easeInOutQuint = (t) => {
  const x = clamp(t)
  return x < 0.5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2
}

function hexToRgb(hex) {
  const clean = (hex || '#000000').replace('#', '')
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6)
  const num = parseInt(full, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

export function lerpColor(hexA, hexB, t) {
  const [r1, g1, b1] = hexToRgb(hexA)
  const [r2, g2, b2] = hexToRgb(hexB)
  const k = clamp(t)
  return `rgb(${Math.round(lerp(r1, r2, k))}, ${Math.round(lerp(g1, g2, k))}, ${Math.round(lerp(b1, b2, k))})`
}

export function hexAlpha(hex, alpha) {
  const [r, g, b] = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha)})`
}

function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function drawCoverImage(ctx, img, x, y, w, h, radius = 0, zoom = 1, panX = 0, panY = 0) {
  ctx.save()
  if (radius > 0) {
    roundRectPath(ctx, x, y, w, h, radius)
    ctx.clip()
  } else {
    ctx.beginPath()
    ctx.rect(x, y, w, h)
    ctx.clip()
  }
  if (img && img.complete && img.naturalWidth > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight
    const boxRatio = w / h
    let dw = w * zoom
    let dh = h * zoom
    if (imgRatio > boxRatio) {
      dh = h * zoom
      dw = dh * imgRatio
    } else {
      dw = w * zoom
      dh = dw / imgRatio
    }
    const dx = x + (w - dw) / 2 + panX
    const dy = y + (h - dh) / 2 + panY
    ctx.drawImage(img, dx, dy, dw, dh)
  } else {
    const grad = ctx.createLinearGradient(x, y, x + w, y + h)
    grad.addColorStop(0, '#1e293b')
    grad.addColorStop(1, '#0f172a')
    ctx.fillStyle = grad
    ctx.fillRect(x, y, w, h)
  }
  ctx.restore()
}

function drawAnimatedPolyline(ctx, points, progress) {
  if (!points.length || progress <= 0) return
  const segLengths = []
  let totalLen = 0
  for (let i = 1; i < points.length; i += 1) {
    const dx = points[i][0] - points[i - 1][0]
    const dy = points[i][1] - points[i - 1][1]
    const len = Math.hypot(dx, dy)
    segLengths.push(len)
    totalLen += len
  }
  let remaining = totalLen * clamp(progress)
  ctx.beginPath()
  ctx.moveTo(points[0][0], points[0][1])
  for (let i = 1; i < points.length; i += 1) {
    const len = segLengths[i - 1]
    if (remaining >= len) {
      ctx.lineTo(points[i][0], points[i][1])
      remaining -= len
    } else if (remaining > 0) {
      const f = remaining / Math.max(0.0001, len)
      ctx.lineTo(
        lerp(points[i - 1][0], points[i][0], f),
        lerp(points[i - 1][1], points[i][1], f)
      )
      break
    } else {
      break
    }
  }
  ctx.stroke()
}

function drawVignette(ctx, w, h, strength = 0.25) {
  const grad = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.34, w / 2, h / 2, Math.max(w, h) * 0.72)
  grad.addColorStop(0, 'rgba(0,0,0,0)')
  grad.addColorStop(1, `rgba(0,0,0,${strength})`)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)
}

function drawDemoBadge(ctx, w, h, text, dark = false) {
  ctx.save()
  ctx.font = `600 ${Math.round(h * 0.015)}px "Space Grotesk", sans-serif`
  const padX = 16
  const tw = ctx.measureText(text).width + padX * 2
  const bh = Math.round(h * 0.032)
  const bx = w - tw - 28
  const by = h - bh - 22
  roundRectPath(ctx, bx, by, tw, bh, bh / 2)
  ctx.fillStyle = dark ? 'rgba(15,23,42,0.72)' : 'rgba(255,255,255,0.86)'
  ctx.fill()
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.12)'
  ctx.lineWidth = 1.2
  ctx.stroke()
  ctx.fillStyle = dark ? 'rgba(248,250,252,0.78)' : 'rgba(15,23,42,0.72)'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, bx + padX, by + bh / 2 + 1)
  ctx.restore()
}

function getSceneBounds(scenes, index, fallbackStart, fallbackEnd) {
  const s = scenes?.[index]
  return {
    start: s ? s.start : fallbackStart,
    end: s ? s.end : fallbackEnd,
  }
}

// ============================================================================
// FILM 01: LANDING PAGE FLYOVER (1440 x 1152 · 14.5s)
// ============================================================================
function renderLandingFlyover(ctx, w, h, t, cfg, scenes, assets) {
  const s1 = getSceneBounds(scenes, 0, 0, 3.2)
  const s2 = getSceneBounds(scenes, 1, 3.2, 8.2)
  const s3 = getSceneBounds(scenes, 2, 8.2, 11.4)
  const s4 = getSceneBounds(scenes, 3, 11.4, 14.5)

  // Soft studio cyclorama background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h)
  bgGrad.addColorStop(0, cfg.bg || '#F4F6FA')
  bgGrad.addColorStop(1, '#E2E8F0')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, w, h)

  // Subtle architectural grid on studio floor
  ctx.save()
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.045)'
  ctx.lineWidth = 1
  for (let gx = 0; gx < w; gx += 72) {
    ctx.beginPath()
    ctx.moveTo(gx, 0)
    ctx.lineTo(gx, h)
    ctx.stroke()
  }
  for (let gy = 0; gy < h; gy += 72) {
    ctx.beginPath()
    ctx.moveTo(0, gy)
    ctx.lineTo(w, gy)
    ctx.stroke()
  }
  ctx.restore()

  // Continuous single-camera choreography parameters
  const pEnter = easeOutQuart(invLerp(s1.start, s1.start + 0.7, t))
  const pTiltIn = easeInOutCubic(invLerp(s1.end - 0.5, s2.start + 1.0, t))
  const pScroll = easeInOutCubic(invLerp(s2.start + 0.3, s2.end - 0.4, t))
  const pOverview = easeInOutCubic(invLerp(s2.end - 0.3, s3.start + 1.2, t))
  const pReturn = easeInOutQuint(invLerp(s3.end - 0.4, s4.start + 1.3, t))

  // Camera state: scale, vertical pan of page, isometric skew/tilt
  let camScale = lerp(0.95, 1.0, pEnter)
  let pageScrollY = 0
  let tilt = 0 // 0 = flat, 1 = cinematic 3D flyover angle
  let skewX = 0
  let offsetY = 0

  // Blend smoothly through the 4 continuous phases
  tilt = pTiltIn * (1 - pReturn)
  skewX = lerp(0, -0.14, pTiltIn) * (1 - pOverview * 0.35) * (1 - pReturn)
  pageScrollY = lerp(0, 920, pScroll) * (1 - pOverview * 0.52) * (1 - pReturn)
  camScale =
    lerp(0.95, 1.0, pEnter) *
    lerp(1.0, 0.92, pTiltIn) *
    lerp(1.0, 0.56, pOverview) /
    lerp(1.0, 0.56 * 0.92, pReturn)
  offsetY = lerp(0, -35, pTiltIn) + lerp(0, 50, pOverview) * (1 - pReturn)

  const pageW = 1200
  const pageH = 1980

  ctx.save()
  ctx.translate(w / 2, h / 2 + offsetY)
  ctx.scale(camScale, camScale * lerp(1, 0.86, tilt))
  ctx.transform(1, skewX * 0.32, skewX, 1, 0, 0)

  const px = -pageW / 2
  const py = -h * 0.43 - pageScrollY

  // Ground cast shadow beneath the floating page plane
  ctx.save()
  ctx.shadowColor = `rgba(15, 23, 42, ${lerp(0.12, 0.28, tilt)})`
  ctx.shadowBlur = lerp(24, 68, tilt)
  ctx.shadowOffsetX = lerp(0, 32, tilt)
  ctx.shadowOffsetY = lerp(12, 46, tilt)
  roundRectPath(ctx, px, py, pageW, pageH, 24)
  ctx.fillStyle = '#FFFFFF'
  ctx.fill()
  ctx.restore()

  // Clip crisp page surface
  ctx.save()
  roundRectPath(ctx, px, py, pageW, pageH, 24)
  ctx.clip()

  // Page background
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(px, py, pageW, pageH)

  // --- SECTION 1: TOP NAV + HERO (0 .. 760) ---
  ctx.fillStyle = '#0B0E14'
  ctx.fillRect(px, py, pageW, 740)

  // Hero car background photo with subtle light sheen
  drawCoverImage(ctx, assets.hypercar, px, py + 84, pageW, 656, 0, 1.04, 0, 18)
  const heroOverlay = ctx.createLinearGradient(px, py + 84, px + pageW * 0.8, py + 740)
  heroOverlay.addColorStop(0, 'rgba(9, 12, 18, 0.86)')
  heroOverlay.addColorStop(0.55, 'rgba(9, 12, 18, 0.42)')
  heroOverlay.addColorStop(1, 'rgba(9, 12, 18, 0.78)')
  ctx.fillStyle = heroOverlay
  ctx.fillRect(px, py + 84, pageW, 656)

  // Moving studio sheen during flat establish
  const sheenX = lerp(px - 300, px + pageW + 300, invLerp(s1.start + 0.5, s1.end, t))
  const sheenGrad = ctx.createLinearGradient(sheenX - 180, py, sheenX + 180, py + 740)
  sheenGrad.addColorStop(0, 'rgba(255,255,255,0)')
  sheenGrad.addColorStop(0.5, 'rgba(255,255,255,0.12)')
  sheenGrad.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = sheenGrad
  ctx.fillRect(px, py + 84, pageW, 656)

  // Top Nav Bar (preserved anchor!)
  ctx.fillStyle = 'rgba(11, 14, 20, 0.92)'
  ctx.fillRect(px, py, pageW, 84)
  ctx.fillStyle = cfg.accent || '#E11D48'
  ctx.beginPath()
  ctx.arc(px + 54, py + 42, 8, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '700 22px "Space Grotesk", sans-serif'
  ctx.textBaseline = 'middle'
  ctx.fillText(cfg.brandMark || 'VALKYRIE MOTOR', px + 76, py + 42)

  ctx.font = '500 16px Inter, sans-serif'
  ctx.fillStyle = 'rgba(248,250,252,0.72)'
  const navItems = ['Models', 'Engineering', 'Showroom', 'Bespoke']
  navItems.forEach((label, idx) => {
    ctx.fillText(label, px + 560 + idx * 116, py + 42)
  })
  roundRectPath(ctx, px + pageW - 188, py + 22, 148, 40, 20)
  ctx.fillStyle = cfg.accent || '#E11D48'
  ctx.fill()
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '600 15px "Space Grotesk", sans-serif'
  ctx.fillText('Reserve Slot', px + pageW - 159, py + 43)

  // Hero Typography
  ctx.fillStyle = cfg.accent || '#E11D48'
  ctx.font = '700 16px "Space Grotesk", sans-serif'
  ctx.fillText('FLAGSHIP GRAND TOURER · BENGALURU ATELIER', px + 64, py + 206)

  ctx.fillStyle = '#FFFFFF'
  ctx.font = '700 72px "Space Grotesk", sans-serif'
  const heroLine = t > s4.start ? cfg.closingTitle || 'Reserve Your Private Build Slot.' : cfg.heroHeadline || 'Sculpted For Pure Velocity.'
  ctx.fillText(heroLine.slice(0, 34), px + 64, py + 292)

  ctx.fillStyle = 'rgba(226, 232, 240, 0.88)'
  ctx.font = '400 24px Inter, sans-serif'
  ctx.fillText((cfg.heroSub || '').slice(0, 74), px + 64, py + 368)

  // Hero CTA pill (gleams during scene 4 closing)
  const ctaGlow = easeOutCubic(invLerp(s4.start + 0.5, s4.end - 0.6, t))
  roundRectPath(ctx, px + 64, py + 428, 250, 58, 29)
  ctx.fillStyle = cfg.accent || '#E11D48'
  ctx.fill()
  if (ctaGlow > 0) {
    ctx.strokeStyle = `rgba(255,255,255,${0.85 * Math.sin(ctaGlow * Math.PI)})`
    ctx.lineWidth = 3
    ctx.stroke()
  }
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '600 18px "Space Grotesk", sans-serif'
  ctx.fillText('Explore Specifications →', px + 92, py + 458)

  // Hero telemetry bar
  const kpis = [
    { label: 'OUTPUT', val: cfg.metric1 || '980 PS' },
    { label: 'ACCELERATION', val: cfg.metric2 || '2.4s 0–100' },
    { label: 'EX-SHOWROOM (DEMO)', val: cfg.metric3 || '₹2.45 Cr' },
  ]
  kpis.forEach((k, i) => {
    const kx = px + 64 + i * 280
    const ky = py + 585
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'
    roundRectPath(ctx, kx, ky, 252, 102, 16)
    ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.fillStyle = 'rgba(148,163,184,0.9)'
    ctx.font = '600 13px "Space Grotesk", sans-serif'
    ctx.fillText(k.label, kx + 22, ky + 32)
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '700 32px "Space Grotesk", sans-serif'
    ctx.fillText(k.val, kx + 22, ky + 70)
  })

  // --- SECTION 2: ENGINEERING METRICS & 3 ANCHORED LIFTING CARDS (740 .. 1380) ---
  ctx.fillStyle = '#F8FAFC'
  ctx.fillRect(px, py + 740, pageW, 640)
  ctx.fillStyle = cfg.accent || '#E11D48'
  ctx.font = '700 15px "Space Grotesk", sans-serif'
  ctx.fillText('02 · BESPOKE ENGINEERING & TRIM ARCHITECTURE', px + 64, py + 812)
  ctx.fillStyle = '#0F172A'
  ctx.font = '700 44px "Space Grotesk", sans-serif'
  ctx.fillText('Three Atelier Configurations', px + 64, py + 868)

  const cards = [
    { tag: 'CARBON AERO', title: 'GT-09 Stradale', price: '₹2.45 Cr', desc: 'Forged carbon monocoque & active rear wing.', color: cfg.accent || '#E11D48' },
    { tag: 'TRACK EDITION', title: 'GT-09 Corsa', price: '₹2.88 Cr', desc: 'Titanium exhaust, ceramic discs & telemetry HUD.', color: '#0F172A' },
    { tag: 'ATELIER 1 OF 8', title: 'GT-09 Bespoke', price: '₹3.35 Cr', desc: 'Custom hand-stitched cabin & private circuit delivery.', color: '#0284C7' },
  ]

  // Card lift sequence tied to exact footprints on page!
  cards.forEach((card, i) => {
    const cx = px + 64 + i * 366
    const cy = py + 936
    const cw = 340
    const ch = 368

    // Original anchor footprint outline stays visible on page
    roundRectPath(ctx, cx, cy, cw, ch, 20)
    ctx.fillStyle = 'rgba(15, 23, 42, 0.05)'
    ctx.fill()
    ctx.setLineDash([6, 6])
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)'
    ctx.lineWidth = 1.5
    ctx.stroke()
    ctx.setLineDash([])

    // Card lift progress during Scene 2
    const liftStart = s2.start + 0.5 + i * 0.85
    const liftUp = easeOutCubic(invLerp(liftStart, liftStart + 0.9, t))
    const liftDown = easeInOutCubic(invLerp(s2.end - 0.4, s3.start + 0.6, t))
    const lift = liftUp * (1 - liftDown) * 34

    ctx.save()
    ctx.shadowColor = `rgba(15, 23, 42, ${lerp(0.08, 0.24, lift / 34)})`
    ctx.shadowBlur = lerp(12, 38, lift / 34)
    ctx.shadowOffsetX = lift * 0.45
    ctx.shadowOffsetY = 8 + lift * 0.85

    roundRectPath(ctx, cx - lift * 0.25, cy - lift, cw, ch, 20)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    ctx.strokeStyle = lift > 4 ? hexAlpha(card.color, 0.55) : 'rgba(15,23,42,0.08)'
    ctx.lineWidth = lift > 4 ? 2.5 : 1.2
    ctx.stroke()
    ctx.restore()

    const lx = cx - lift * 0.25
    const ly = cy - lift
    roundRectPath(ctx, lx + 20, ly + 22, 132, 30, 15)
    ctx.fillStyle = hexAlpha(card.color, 0.12)
    ctx.fill()
    ctx.fillStyle = card.color
    ctx.font = '700 13px "Space Grotesk", sans-serif'
    ctx.fillText(card.tag, lx + 34, ly + 38)

    ctx.fillStyle = '#0F172A'
    ctx.font = '700 30px "Space Grotesk", sans-serif'
    ctx.fillText(card.title, lx + 22, ly + 104)

    ctx.fillStyle = '#475569'
    ctx.font = '400 18px Inter, sans-serif'
    ctx.fillText(card.desc.slice(0, 32), lx + 22, ly + 154)
    ctx.fillText(card.desc.slice(32), lx + 22, ly + 180)

    ctx.fillStyle = '#0F172A'
    ctx.font = '700 34px "Space Grotesk", sans-serif'
    ctx.fillText(card.price, lx + 22, ly + 286)
    ctx.fillStyle = '#64748B'
    ctx.font = '500 14px Inter, sans-serif'
    ctx.fillText('Ex-Showroom India (Demo)', lx + 22, ly + 322)
  })

  // --- SECTION 3: EDITORIAL GALLERY & SHOWROOM FOOTER (1380 .. 1980) ---
  ctx.fillStyle = '#0F172A'
  ctx.fillRect(px, py + 1380, pageW, 600)
  drawCoverImage(ctx, assets.horizon, px + 64, py + 1440, 560, 340, 18, 1.05)
  ctx.fillStyle = '#F8FAFC'
  ctx.font = '700 38px "Space Grotesk", sans-serif'
  ctx.fillText('Private Track Commissioning', px + 664, py + 1520)
  ctx.fillStyle = 'rgba(226,232,240,0.78)'
  ctx.font = '400 20px Inter, sans-serif'
  ctx.fillText('Telemetry calibration & handover in Bengaluru.', px + 664, py + 1574)
  ctx.fillText('Includes 5-year ceramic & aero stewardship.', px + 664, py + 1608)

  roundRectPath(ctx, px + 664, py + 1666, 260, 56, 28)
  ctx.fillStyle = cfg.accent || '#E11D48'
  ctx.fill()
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '600 17px "Space Grotesk", sans-serif'
  ctx.fillText('Book Private Viewing →', px + 696, py + 1695)

  // Footer hairline
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'
  ctx.beginPath()
  ctx.moveTo(px + 64, py + 1860)
  ctx.lineTo(px + pageW - 64, py + 1860)
  ctx.stroke()
  ctx.fillStyle = 'rgba(148,163,184,0.78)'
  ctx.font = '500 15px "Space Grotesk", sans-serif'
  ctx.fillText(`${cfg.brandMark || 'VALKYRIE MOTOR'} · ${cfg.demoLabel || 'DEMO DATA'}`, px + 64, py + 1910)

  ctx.restore() // end page clip
  ctx.restore() // end 3D camera transform

  // Subtle edge Depth-of-Field vignette during mid flyover
  if (tilt > 0.05) {
    const dofTop = ctx.createLinearGradient(0, 0, 0, h * 0.24)
    dofTop.addColorStop(0, `rgba(244, 246, 250, ${0.65 * tilt})`)
    dofTop.addColorStop(1, 'rgba(244, 246, 250, 0)')
    ctx.fillStyle = dofTop
    ctx.fillRect(0, 0, w, h * 0.24)
  }

  drawDemoBadge(ctx, w, h, cfg.demoLabel || 'FICTIONAL SHOWROOM DEMO DATA', false)
}

// ============================================================================
// FILM 02: APP MOTION REEL (1920 x 1080 · 15.1s)
// ============================================================================
function renderAppMotionReel(ctx, w, h, t, cfg, scenes, assets) {
  const s1 = getSceneBounds(scenes, 0, 0, 3.1)
  const s2 = getSceneBounds(scenes, 1, 3.1, 6.6)
  const s3 = getSceneBounds(scenes, 2, 6.6, 11.7)
  const s4 = getSceneBounds(scenes, 3, 11.7, 15.1)

  const accent = cfg.accent || '#2563EB'
  const emerald = cfg.secondary || '#10B981'

  // Crisp studio canvas background
  const bgGrad = ctx.createLinearGradient(0, 0, w, h)
  bgGrad.addColorStop(0, cfg.bg || '#F1F5F9')
  bgGrad.addColorStop(1, '#E2E8F0')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, w, h)

  // Soft radial studio light behind app frame
  const glow = ctx.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, 820)
  glow.addColorStop(0, hexAlpha(accent, 0.12))
  glow.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)

  // Scene 1: Task prompt card expanding cleanly into App Window
  const pIntro = easeOutCubic(invLerp(s1.start, s1.start + 0.6, t))
  const pOpenApp = easeInOutCubic(invLerp(s1.end - 0.7, s2.start + 0.5, t))
  const pResolve = easeInOutCubic(invLerp(s3.end - 0.3, s4.start + 0.7, t))

  // Intro Headline (fades cleanly as app opens)
  if (pOpenApp < 0.99) {
    ctx.save()
    ctx.globalAlpha = pIntro * (1 - pOpenApp)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    roundRectPath(ctx, w / 2 - 126, h * 0.32 - 22, 252, 44, 22)
    ctx.fillStyle = hexAlpha(accent, 0.12)
    ctx.fill()
    ctx.fillStyle = accent
    ctx.font = '700 18px "Space Grotesk", sans-serif'
    ctx.fillText(cfg.brandMark || 'NOVIBOOK', w / 2, h * 0.32)

    ctx.fillStyle = '#0F172A'
    ctx.font = '700 76px "Space Grotesk", sans-serif'
    ctx.fillText(cfg.heroHeadline || 'Book a Cinema Crew in 12 Seconds.', w / 2, h * 0.45)

    ctx.fillStyle = '#475569'
    ctx.font = '400 28px Inter, sans-serif'
    ctx.fillText(cfg.heroSub || 'Single-task product flow · Demonstration UI', w / 2, h * 0.54)
    ctx.restore()
  }

  // App Workspace Window (scales up cleanly from center anchor)
  if (pOpenApp > 0.01) {
    const winW = 1480
    const winH = 840
    const scale = lerp(0.76, 1.0, pOpenApp) * lerp(1.0, 0.92, pResolve)
    const wx = -winW / 2
    const wy = -winH / 2

    ctx.save()
    ctx.translate(w / 2, h / 2)
    ctx.scale(scale, scale)
    ctx.globalAlpha = clamp(pOpenApp * 1.4) * lerp(1, 0.22, pResolve)

    // Window frame shadow
    ctx.save()
    ctx.shadowColor = 'rgba(15, 23, 42, 0.16)'
    ctx.shadowBlur = 54
    ctx.shadowOffsetY = 24
    roundRectPath(ctx, wx, wy, winW, winH, 26)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    ctx.restore()

    // Window clip
    ctx.save()
    roundRectPath(ctx, wx, wy, winW, winH, 26)
    ctx.clip()

    // Top Chrome Bar
    ctx.fillStyle = '#F8FAFC'
    ctx.fillRect(wx, wy, winW, 64)
    ctx.strokeStyle = '#E2E8F0'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(wx, wy + 64)
    ctx.lineTo(wx + winW, wy + 64)
    ctx.stroke()
    ;['#EF4444', '#F59E0B', '#10B981'].forEach((c, i) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(wx + 34 + i * 24, wy + 32, 7, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.fillStyle = '#334155'
    ctx.font = '600 18px "Space Grotesk", sans-serif'
    ctx.textBaseline = 'middle'
    ctx.fillText(`${cfg.projectName || 'NoviBook Studio OS'} · Production Scheduler`, wx + 124, wy + 32)

    // Left Sidebar
    ctx.fillStyle = '#F8FAFC'
    ctx.fillRect(wx, wy + 64, 280, winH - 64)
    ctx.strokeStyle = '#E2E8F0'
    ctx.beginPath()
    ctx.moveTo(wx + 280, wy + 64)
    ctx.lineTo(wx + 280, wy + winH)
    ctx.stroke()

    const nav = ['Overview', 'Stage Booking', 'Crew Roster', 'Invoices (₹)', 'Call Sheets']
    nav.forEach((item, idx) => {
      const ny = wy + 114 + idx * 62
      if (idx === 1) {
        roundRectPath(ctx, wx + 22, ny - 22, 236, 48, 12)
        ctx.fillStyle = hexAlpha(accent, 0.12)
        ctx.fill()
      }
      ctx.fillStyle = idx === 1 ? accent : '#475569'
      ctx.font = `${idx === 1 ? 700 : 500} 19px Inter, sans-serif`
      ctx.fillText(item, wx + 44, ny + 2)
    })

    // Main Content Area
    const mx = wx + 328
    const my = wy + 108

    ctx.fillStyle = '#0F172A'
    ctx.font = '700 34px "Space Grotesk", sans-serif'
    ctx.fillText('Select Studio Slot', mx, my + 16)
    ctx.fillStyle = '#64748B'
    ctx.font = '400 19px Inter, sans-serif'
    ctx.fillText('Bengaluru Production Hub · Instant Crew Allocation', mx, my + 56)

    // Interaction timeline checkpoints inside Scene 3
    const slotClicked = t >= s3.start + 1.55
    const confirmClicked = t >= s3.start + 3.65

    // 3 Studio Slot Cards
    const slots = [
      { name: 'Daylight Loft A', time: 'Thu, 17 Dec · 10:00', rate: '₹34,000', tag: 'AVAILABLE' },
      { name: cfg.taskTitle || 'Cinema Shoot · Bengaluru Stage B', time: cfg.taskDate || 'Fri, 18 Dec · 09:00 IST', rate: cfg.taskPrice || '₹48,500', tag: 'RECOMMENDED' },
      { name: 'Soundstage C (Dolby)', time: 'Sat, 19 Dec · 14:00', rate: '₹62,000', tag: 'AVAILABLE' },
    ]

    slots.forEach((slot, idx) => {
      const sy = my + 104 + idx * 142
      const isTarget = idx === 1
      const isSelected = isTarget && slotClicked
      roundRectPath(ctx, mx, sy, 620, 122, 18)
      ctx.fillStyle = isSelected ? hexAlpha(accent, 0.08) : '#FFFFFF'
      ctx.fill()
      ctx.strokeStyle = isSelected ? accent : '#E2E8F0'
      ctx.lineWidth = isSelected ? 3 : 1.5
      ctx.stroke()

      ctx.fillStyle = isSelected ? accent : '#64748B'
      ctx.font = '700 13px "Space Grotesk", sans-serif'
      ctx.fillText(isSelected ? 'SELECTED SLOT' : slot.tag, mx + 26, sy + 30)

      ctx.fillStyle = '#0F172A'
      ctx.font = '700 24px "Space Grotesk", sans-serif'
      ctx.fillText(slot.name.slice(0, 34), mx + 26, sy + 64)

      ctx.fillStyle = '#64748B'
      ctx.font = '400 18px Inter, sans-serif'
      ctx.fillText(slot.time, mx + 26, sy + 96)

      ctx.fillStyle = '#0F172A'
      ctx.font = '700 26px "Space Grotesk", sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText(slot.rate, mx + 592, sy + 64)
      ctx.textAlign = 'left'
    })

    // Right Booking Summary Panel
    const rx = mx + 660
    const ry = my + 104
    roundRectPath(ctx, rx, ry, 444, 548, 22)
    ctx.fillStyle = '#F8FAFC'
    ctx.fill()
    ctx.strokeStyle = '#E2E8F0'
    ctx.lineWidth = 1.5
    ctx.stroke()

    drawCoverImage(ctx, assets.campus, rx + 22, ry + 22, 400, 186, 14, 1.05)

    // Status chip
    roundRectPath(ctx, rx + 24, ry + 232, 148, 34, 17)
    ctx.fillStyle = confirmClicked ? hexAlpha(emerald, 0.16) : hexAlpha(accent, 0.12)
    ctx.fill()
    ctx.fillStyle = confirmClicked ? emerald : accent
    ctx.font = '700 14px "Space Grotesk", sans-serif'
    ctx.fillText(confirmClicked ? '● CONFIRMED' : slotClicked ? '● READY TO HOLD' : '● DRAFT', rx + 42, ry + 250)

    ctx.fillStyle = '#0F172A'
    ctx.font = '700 24px "Space Grotesk", sans-serif'
    ctx.fillText((cfg.taskTitle || 'Cinema Shoot · Stage B').slice(0, 28), rx + 24, ry + 298)
    ctx.fillStyle = '#475569'
    ctx.font = '400 18px Inter, sans-serif'
    ctx.fillText(cfg.taskDate || 'Fri, 18 Dec · 09:00 IST', rx + 24, ry + 332)

    ctx.strokeStyle = '#E2E8F0'
    ctx.beginPath()
    ctx.moveTo(rx + 24, ry + 368)
    ctx.lineTo(rx + 420, ry + 368)
    ctx.stroke()

    ctx.fillStyle = '#64748B'
    ctx.font = '500 17px Inter, sans-serif'
    ctx.fillText('Total Estimate (Demo)', rx + 24, ry + 404)
    ctx.fillStyle = '#0F172A'
    ctx.font = '700 32px "Space Grotesk", sans-serif'
    ctx.textAlign = 'right'
    ctx.fillText(cfg.taskPrice || '₹48,500', rx + 420, ry + 404)
    ctx.textAlign = 'left'

    // Exact button target center: (rx + 222, ry + 486)
    const btnX = rx + 24
    const btnY = ry + 452
    const btnW = 396
    const btnH = 68
    const pressScale =
      t >= s3.start + 3.55 && t <= s3.start + 3.85
        ? 1 - 0.03 * Math.sin(invLerp(s3.start + 3.55, s3.start + 3.85, t) * Math.PI)
        : 1

    ctx.save()
    ctx.translate(btnX + btnW / 2, btnY + btnH / 2)
    ctx.scale(pressScale, pressScale)
    roundRectPath(ctx, -btnW / 2, -btnH / 2, btnW, btnH, 16)
    ctx.fillStyle = confirmClicked ? emerald : accent
    ctx.fill()
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '700 20px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(
      confirmClicked ? '✓ Booking Confirmed' : `Confirm ${cfg.taskPrice || '₹48,500'} Hold`,
      0,
      1
    )
    ctx.restore()

    // Pixel-aligned Animated Cursor inside Scene 3
    if (t >= s3.start && t <= s3.end + 0.1) {
      const slotTargetX = mx + 320
      const slotTargetY = my + 104 + 142 + 61
      const btnTargetX = rx + 222
      const btnTargetY = ry + 486

      let curX = wx + winW - 80
      let curY = wy + winH - 60

      if (t < s3.start + 1.45) {
        const p = easeInOutCubic(invLerp(s3.start, s3.start + 1.45, t))
        curX = lerp(wx + winW - 120, slotTargetX, p)
        curY = lerp(wy + winH - 80, slotTargetY, p)
      } else if (t < s3.start + 2.1) {
        curX = slotTargetX
        curY = slotTargetY
      } else {
        const p = easeInOutCubic(invLerp(s3.start + 2.1, s3.start + 3.5, t))
        curX = lerp(slotTargetX, btnTargetX, p)
        curY = lerp(slotTargetY, btnTargetY, p)
      }

      // Click ripples aligned to exact click targets
      ;[
        { at: s3.start + 1.52, x: slotTargetX, y: slotTargetY, col: accent },
        { at: s3.start + 3.62, x: btnTargetX, y: btnTargetY, col: emerald },
      ].forEach((rip) => {
        const rp = invLerp(rip.at, rip.at + 0.65, t)
        if (rp > 0 && rp < 1) {
          ctx.beginPath()
          ctx.arc(rip.x, rip.y, lerp(10, 56, easeOutCubic(rp)), 0, Math.PI * 2)
          ctx.strokeStyle = hexAlpha(rip.col, 1 - rp)
          ctx.lineWidth = 3.5
          ctx.stroke()
        }
      })

      // Crisp vector pointer arrow
      ctx.save()
      ctx.translate(curX, curY)
      ctx.shadowColor = 'rgba(15,23,42,0.28)'
      ctx.shadowBlur = 12
      ctx.shadowOffsetY = 5
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(0, 34)
      ctx.lineTo(10, 26)
      ctx.lineTo(18, 40)
      ctx.lineTo(24, 36)
      ctx.lineTo(16, 22)
      ctx.lineTo(28, 22)
      ctx.closePath()
      ctx.fillStyle = '#0F172A'
      ctx.fill()
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.restore()
    }

    ctx.restore() // window clip
    ctx.restore() // window transform
  }

  // Scene 4: Centered Confirmed Result Card + App Name Resolve
  if (pResolve > 0.01) {
    ctx.save()
    ctx.globalAlpha = pResolve
    const cardW = 780
    const cardH = 380
    const cx = w / 2 - cardW / 2
    const cy = h / 2 - cardH / 2 - 42 + lerp(34, 0, easeOutCubic(pResolve))

    ctx.shadowColor = 'rgba(15, 23, 42, 0.14)'
    ctx.shadowBlur = 48
    ctx.shadowOffsetY = 20
    roundRectPath(ctx, cx, cy, cardW, cardH, 28)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    ctx.shadowColor = 'transparent'
    ctx.strokeStyle = hexAlpha(emerald, 0.35)
    ctx.lineWidth = 2
    ctx.stroke()

    // Animated emerald check circle
    ctx.beginPath()
    ctx.arc(w / 2, cy + 84, 38, 0, Math.PI * 2)
    ctx.fillStyle = hexAlpha(emerald, 0.14)
    ctx.fill()

    const checkProg = easeOutCubic(invLerp(s4.start + 0.3, s4.start + 1.1, t))
    ctx.strokeStyle = emerald
    ctx.lineWidth = 6
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    drawAnimatedPolyline(
      ctx,
      [
        [w / 2 - 16, cy + 84],
        [w / 2 - 4, cy + 97],
        [w / 2 + 19, cy + 72],
      ],
      checkProg
    )

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#0F172A'
    ctx.font = '700 46px "Space Grotesk", sans-serif'
    ctx.fillText(cfg.closingTitle || 'Slot Locked. Crew Notified.', w / 2, cy + 178)

    ctx.fillStyle = '#475569'
    ctx.font = '500 24px Inter, sans-serif'
    ctx.fillText(
      `${cfg.taskTitle || 'Cinema Shoot · Stage B'}  ·  ${cfg.taskPrice || '₹48,500'}`,
      w / 2,
      cy + 236
    )

    ctx.fillStyle = emerald
    ctx.font = '700 18px "Space Grotesk", sans-serif'
    ctx.fillText(`${cfg.taskDate || 'Fri, 18 Dec · 09:00 IST'}  ·  CONFIRMED (DEMO)`, w / 2, cy + 292)

    // App wordmark lockup underneath
    ctx.fillStyle = accent
    ctx.font = '700 32px "Space Grotesk", sans-serif'
    ctx.fillText(cfg.brandMark || 'NOVIBOOK', w / 2, cy + cardH + 74)
    ctx.fillStyle = '#64748B'
    ctx.font = '500 18px Inter, sans-serif'
    ctx.fillText(cfg.projectName || 'NoviBook Studio OS', w / 2, cy + cardH + 112)
    ctx.restore()
  }

  drawDemoBadge(ctx, w, h, cfg.demoLabel || 'FICTIONAL APP DEMO', false)
}

// ============================================================================
// FILM 03: CITY LINE DRAWING STORY (1920 x 1080 · 15.0s)
// ============================================================================
function renderCityLineStory(ctx, w, h, t, cfg, scenes) {
  const s1 = getSceneBounds(scenes, 0, 0, 5.0)
  const s2 = getSceneBounds(scenes, 1, 5.0, 10.0)
  const s3 = getSceneBounds(scenes, 2, 10.0, 15.0)

  const ink = cfg.secondary || '#1C1917'
  const accent = cfg.accent || '#B45309'
  const paper = cfg.bg || '#FAF7F2'

  // Archival parchment paper background
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, w, h)

  // Fine museum drafting hairlines
  ctx.save()
  ctx.strokeStyle = hexAlpha(ink, 0.045)
  ctx.lineWidth = 1
  for (let x = 96; x < w; x += 96) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
  }
  ctx.restore()

  // Top Header Title
  ctx.save()
  ctx.fillStyle = accent
  ctx.font = '700 18px "Space Grotesk", sans-serif'
  ctx.fillText(cfg.brandMark || 'BENGALURU CHRONICLE', 110, 96)
  ctx.fillStyle = ink
  ctx.font = 'italic 44px "Playfair Display", Georgia, serif'
  ctx.fillText(cfg.heroHeadline || 'One Continuous Line of Craft.', 110, 152)
  ctx.restore()

  const baseY = 690
  const leftMargin = 140
  const rightMargin = w - 140

  // Persistent unbroken datum baseline (same line weight 3px throughout!)
  const baseProg = easeOutCubic(invLerp(0, 1.1, t))
  ctx.save()
  ctx.strokeStyle = ink
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(leftMargin, baseY)
  ctx.lineTo(lerp(leftMargin, rightMargin, baseProg), baseY)
  ctx.stroke()

  // Active milestone index & crossfade
  const p1Draw = easeInOutCubic(invLerp(s1.start + 0.3, s1.start + 2.6, t))
  const p1Fade = 1 - easeInOutCubic(invLerp(s1.end - 0.65, s2.start + 0.35, t))

  const p2Draw = easeInOutCubic(invLerp(s2.start + 0.25, s2.start + 2.7, t))
  const p2Fade = 1 - easeInOutCubic(invLerp(s2.end - 0.65, s3.start + 0.35, t))

  const p3Draw = easeInOutCubic(invLerp(s3.start + 0.25, s3.start + 2.7, t))

  const cx = w / 2

  // --- MILESTONE 1: 1537 Kempegowda Hilltop Watchtower & Fort (Monoline) ---
  if (p1Fade > 0.01) {
    ctx.save()
    ctx.globalAlpha = p1Fade
    ctx.strokeStyle = ink
    ctx.lineWidth = 3.2
    const towerPts = [
      [cx - 420, baseY],
      [cx - 320, baseY - 24],
      [cx - 210, baseY - 76],
      [cx - 110, baseY - 92],
      [cx - 95, baseY - 210],
      [cx - 122, baseY - 210],
      [cx - 102, baseY - 252],
      [cx - 64, baseY - 252],
      [cx - 56, baseY - 332],
      [cx - 80, baseY - 332],
      [cx, baseY - 418],
      [cx + 80, baseY - 332],
      [cx + 56, baseY - 332],
      [cx + 64, baseY - 252],
      [cx + 102, baseY - 252],
      [cx + 122, baseY - 210],
      [cx + 95, baseY - 210],
      [cx + 110, baseY - 92],
      [cx + 220, baseY - 72],
      [cx + 335, baseY - 22],
      [cx + 420, baseY],
    ]
    drawAnimatedPolyline(ctx, towerPts, p1Draw)

    // Delicate inner pillars drawn with identical stroke weight
    if (p1Draw > 0.45) {
      const innerP = easeOutCubic(invLerp(0.45, 0.95, p1Draw))
      ctx.strokeStyle = hexAlpha(accent, 0.85)
      drawAnimatedPolyline(
        ctx,
        [
          [cx - 34, baseY - 252],
          [cx - 34, baseY - 332],
          [cx + 34, baseY - 332],
          [cx + 34, baseY - 252],
        ],
        innerP
      )
      drawAnimatedPolyline(
        ctx,
        [
          [cx - 48, baseY - 92],
          [cx - 48, baseY - 196],
          [cx, baseY - 226],
          [cx + 48, baseY - 196],
          [cx + 48, baseY - 92],
        ],
        innerP
      )
    }
    ctx.restore()
  }

  // --- MILESTONE 2: 1889 Lalbagh Glass House Conservatory (Same 3.2px Line Weight!) ---
  if (p2Draw > 0.01 && p2Fade > 0.01) {
    ctx.save()
    ctx.globalAlpha = p2Fade
    ctx.strokeStyle = ink
    ctx.lineWidth = 3.2

    const glassPts = [
      [cx - 450, baseY],
      [cx - 450, baseY - 150],
      [cx - 360, baseY - 215],
      [cx - 240, baseY - 215],
      [cx - 240, baseY - 265],
      [cx - 175, baseY - 355],
      [cx - 88, baseY - 412],
      [cx, baseY - 432],
      [cx + 88, baseY - 412],
      [cx + 175, baseY - 355],
      [cx + 240, baseY - 265],
      [cx + 240, baseY - 215],
      [cx + 360, baseY - 215],
      [cx + 450, baseY - 150],
      [cx + 450, baseY],
    ]
    drawAnimatedPolyline(ctx, glassPts, p2Draw)

    // Symmetrical conservatory ribs
    if (p2Draw > 0.35) {
      const ribP = easeOutCubic(invLerp(0.35, 1, p2Draw))
      ctx.strokeStyle = hexAlpha(accent, 0.85)
      ;[-150, -75, 0, 75, 150].forEach((rx) => {
        const topY = baseY - (rx === 0 ? 432 : Math.abs(rx) === 75 ? 410 : 352)
        drawAnimatedPolyline(
          ctx,
          [
            [cx + rx, baseY],
            [cx + rx, topY],
          ],
          ribP
        )
      })
      drawAnimatedPolyline(
        ctx,
        [
          [cx - 450, baseY - 150],
          [cx + 450, baseY - 150],
        ],
        ribP
      )
    }
    ctx.restore()
  }

  // --- MILESTONE 3: 2026 Namma Metro Viaduct & Modern Innovation Skyline ---
  if (p3Draw > 0.01) {
    ctx.save()
    ctx.strokeStyle = ink
    ctx.lineWidth = 3.2
    const skylinePts = [
      [cx - 470, baseY],
      [cx - 420, baseY - 96],
      [cx - 350, baseY - 96],
      [cx - 350, baseY - 248],
      [cx - 252, baseY - 248],
      [cx - 252, baseY - 122],
      [cx - 190, baseY - 122],
      [cx - 190, baseY - 392],
      [cx - 86, baseY - 436],
      [cx - 86, baseY - 122],
      [cx - 22, baseY - 122],
      [cx - 22, baseY - 340],
      [cx + 88, baseY - 340],
      [cx + 88, baseY - 275],
      [cx + 165, baseY - 275],
      [cx + 165, baseY - 418],
      [cx + 258, baseY - 376],
      [cx + 258, baseY - 122],
      [cx + 350, baseY - 122],
      [cx + 350, baseY - 208],
      [cx + 422, baseY - 208],
      [cx + 422, baseY],
      [cx + 470, baseY],
    ]
    drawAnimatedPolyline(ctx, skylinePts, p3Draw)

    // Elevated metro viaduct + orbital arc connecting back to heritage
    if (p3Draw > 0.4) {
      const arcP = easeOutCubic(invLerp(0.4, 1, p3Draw))
      ctx.strokeStyle = accent
      drawAnimatedPolyline(
        ctx,
        [
          [cx - 470, baseY - 68],
          [cx + 470, baseY - 68],
        ],
        arcP
      )
      // Subtle connecting zenith arc
      ctx.beginPath()
      ctx.arc(cx, baseY - 80, 440, Math.PI * 1.16, lerp(Math.PI * 1.16, Math.PI * 1.84, arcP))
      ctx.stroke()
    }
    ctx.restore()
  }
  ctx.restore()

  // Persistent Calibrated Horizontal Date Axis underneath baseline
  const milestones = [
    { year: cfg.year1 || '1537', place: cfg.place1 || 'Kempegowda Mud Fort & Watchtower', note: cfg.note1 || 'Literal fact: Founded 1537', x: leftMargin + 220, active: t < s2.start },
    { year: cfg.year2 || '1889', place: cfg.place2 || 'Lalbagh Glass House Conservatory', note: cfg.note2 || 'Literal fact: Foundation laid 1889', x: w / 2, active: t >= s2.start && t < s3.start },
    { year: cfg.year3 || '2026', place: cfg.place3 || 'Namma Metro & Innovation Skyline', note: cfg.note3 || 'Modern transit & tech skyline', x: rightMargin - 220, active: t >= s3.start },
  ]

  // Small calibration ruler ticks along the baseline
  ctx.save()
  for (let tx = leftMargin; tx <= rightMargin; tx += 36) {
    ctx.strokeStyle = hexAlpha(ink, 0.22)
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(tx, baseY)
    ctx.lineTo(tx, baseY + (tx % 144 === 0 ? 18 : 9))
    ctx.stroke()
  }

  // Active sliding playhead indicator along the date axis
  const axisProgress =
    t < s2.start
      ? invLerp(s1.start, s2.start, t) * 0.33
      : t < s3.start
        ? 0.33 + invLerp(s2.start, s3.start, t) * 0.33
        : 0.66 + invLerp(s3.start, s3.end, t) * 0.34
  const markerX = lerp(milestones[0].x, milestones[2].x, easeInOutCubic(axisProgress))

  ctx.fillStyle = accent
  ctx.beginPath()
  ctx.arc(markerX, baseY, 9, 0, Math.PI * 2)
  ctx.fill()

  // Milestone year pins & readable editorial captions
  milestones.forEach((m, idx) => {
    const reached = idx === 0 || (idx === 1 && t >= s2.start - 0.2) || (idx === 2 && t >= s3.start - 0.2)
    ctx.fillStyle = m.active ? accent : reached ? ink : hexAlpha(ink, 0.35)
    ctx.beginPath()
    ctx.arc(m.x, baseY, m.active ? 7 : 4.5, 0, Math.PI * 2)
    ctx.fill()

    ctx.textAlign = 'center'
    ctx.font = `${m.active ? 700 : 500} ${m.active ? 34 : 24}px "Space Grotesk", sans-serif`
    ctx.fillText(m.year, m.x, baseY + 56)
  })

  // Active Milestone Large Readable Caption & Historical Note
  const currentM = milestones.find((m) => m.active) || milestones[2]
  ctx.textAlign = 'center'
  ctx.fillStyle = ink
  ctx.font = '700 42px "Space Grotesk", sans-serif'
  ctx.fillText(`${currentM.year} — ${currentM.place}`, w / 2, baseY + 136)

  ctx.fillStyle = hexAlpha(ink, 0.68)
  ctx.font = '400 22px Inter, sans-serif'
  ctx.fillText(currentM.note, w / 2, baseY + 184)

  if (t >= s3.start + 2.4) {
    const pClose = easeOutCubic(invLerp(s3.start + 2.4, s3.start + 3.4, t))
    ctx.globalAlpha = pClose
    ctx.fillStyle = accent
    ctx.font = 'italic 30px "Playfair Display", Georgia, serif'
    ctx.fillText(cfg.closingTitle || 'Heritage Drawn Forward.', w / 2, baseY + 244)
  }
  ctx.restore()

  drawDemoBadge(ctx, w, h, cfg.demoLabel || 'ILLUSTRATIVE LINE CHRONOLOGY', false)
}

// ============================================================================
// FILM 04: PASTEL PAYMENT WORKFLOW PROMO (1920 x 1080 · 35.0s)
// ============================================================================
function drawFriendlyMascot(ctx, cx, cy, t, accent, mood = 'calm') {
  ctx.save()
  const bob = Math.sin(t * 2.6) * 8
  ctx.translate(cx, cy + bob)

  // Soft ground shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.08)'
  ctx.beginPath()
  ctx.ellipse(0, 128 - bob * 0.6, 68, 16, 0, 0, Math.PI * 2)
  ctx.fill()

  // Rounded studio pill body
  roundRectPath(ctx, -74, -84, 148, 184, 74)
  ctx.fillStyle = '#FFFFFF'
  ctx.fill()
  ctx.strokeStyle = hexAlpha(accent, 0.28)
  ctx.lineWidth = 4
  ctx.stroke()

  // Warm pastel cheek blushes
  ctx.fillStyle = 'rgba(251, 146, 60, 0.24)'
  ctx.beginPath()
  ctx.arc(-34, -8, 13, 0, Math.PI * 2)
  ctx.arc(34, -8, 13, 0, Math.PI * 2)
  ctx.fill()

  // Eyes (periodic natural blink)
  const blink = Math.sin(t * 1.9) > 0.96 ? 0.15 : 1
  ctx.fillStyle = '#1E293B'
  ctx.beginPath()
  ctx.ellipse(-22, -26, 7.5, 9 * blink, 0, 0, Math.PI * 2)
  ctx.ellipse(22, -26, 7.5, 9 * blink, 0, 0, Math.PI * 2)
  ctx.fill()

  // Friendly calm smile
  ctx.strokeStyle = '#1E293B'
  ctx.lineWidth = 4.5
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(0, -10, mood === 'settled' ? 18 : 14, 0.18 * Math.PI, 0.82 * Math.PI)
  ctx.stroke()

  // Small pointing / waving accent hand on right side (kept well clear of phone)
  const waveAngle = mood === 'wave' ? Math.sin(t * 6) * 0.25 : 0
  ctx.save()
  ctx.translate(72, 10)
  ctx.rotate(-0.35 + waveAngle)
  roundRectPath(ctx, 0, -12, 42, 24, 12)
  ctx.fillStyle = accent
  ctx.fill()
  ctx.restore()

  // Small rupee coin badge on chest
  ctx.beginPath()
  ctx.arc(0, 44, 22, 0, Math.PI * 2)
  ctx.fillStyle = hexAlpha(accent, 0.14)
  ctx.fill()
  ctx.fillStyle = accent
  ctx.font = '700 24px "Space Grotesk", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('₹', 0, 45)
  ctx.restore()
}

function renderPastelPayment(ctx, w, h, t, cfg, scenes) {
  const s1 = getSceneBounds(scenes, 0, 0, 8.5)
  const s2 = getSceneBounds(scenes, 1, 8.5, 17.5)
  const s3 = getSceneBounds(scenes, 2, 17.5, 26.5)
  const s4 = getSceneBounds(scenes, 3, 26.5, 35.0)

  const accent = cfg.accent || '#0F766E'

  // Smooth pastel backdrop color transitions across the 4 steps
  const p12 = easeInOutCubic(invLerp(s2.start - 0.7, s2.start + 0.8, t))
  const p23 = easeInOutCubic(invLerp(s3.start - 0.7, s3.start + 0.8, t))
  const p34 = easeInOutCubic(invLerp(s4.start - 0.7, s4.start + 0.8, t))

  let bgColor = lerpColor(cfg.bg || '#FFF1E6', '#E6F7F0', p12)
  if (p23 > 0) bgColor = lerpColor(bgColor, '#EEF2FF', p23)
  if (p34 > 0) bgColor = lerpColor(bgColor, '#FEF3C7', p34)

  ctx.fillStyle = bgColor
  ctx.fillRect(0, 0, w, h)

  // Soft pastel ambient circles (subtle, never noisy)
  ctx.fillStyle = 'rgba(255,255,255,0.45)'
  ctx.beginPath()
  ctx.arc(w * 0.18, h * 0.2, 260, 0, Math.PI * 2)
  ctx.arc(w * 0.84, h * 0.78, 320, 0, Math.PI * 2)
  ctx.fill()

  // Left-side step narrative + friendly companion mascot (respectfully spaced clear of phone!)
  const stepIndex = t < s2.start ? 1 : t < s3.start ? 2 : t < s4.start ? 3 : 4
  const stepTitles = [
    { num: 'STEP 01', heading: 'Create Invoice', body: 'Fill client & INR amount cleanly in one screen.' },
    { num: 'STEP 02', heading: 'Share UPI Link', body: 'Send a lightweight payment card directly to client.' },
    { num: 'STEP 03', heading: 'One-Tap Authorize', body: 'Client confirms via privacy-safe masked UPI ID.' },
    { num: 'STEP 04', heading: cfg.closingTitle || '₹24,500 Settled Directly.', body: `Ref #${cfg.refCode || 'KP-DEMO-4092'} · Demo Balance ${cfg.demoBalance || '₹1,84,500'}` },
  ]
  const cur = stepTitles[stepIndex - 1]

  ctx.save()
  ctx.fillStyle = accent
  ctx.font = '700 20px "Space Grotesk", sans-serif'
  ctx.fillText(`${cfg.brandMark || 'KALAPAY'}  ·  ${cur.num}`, 110, 176)

  ctx.fillStyle = '#0F172A'
  ctx.font = '700 62px "Space Grotesk", sans-serif'
  ctx.fillText(cur.heading.slice(0, 26), 110, 252)

  ctx.fillStyle = '#475569'
  ctx.font = '400 25px Inter, sans-serif'
  ctx.fillText(cur.body.slice(0, 52), 110, 316)

  // 4-step progress pills
  for (let i = 1; i <= 4; i += 1) {
    const active = i === stepIndex
    roundRectPath(ctx, 110 + (i - 1) * 56, 368, active ? 44 : 18, 10, 5)
    ctx.fillStyle = active ? accent : 'rgba(15, 23, 42, 0.16)'
    ctx.fill()
  }
  ctx.restore()

  // Friendly companion mascot positioned cleanly in bottom-left studio quadrant
  drawFriendlyMascot(
    ctx,
    340,
    720,
    t,
    accent,
    stepIndex === 2 ? 'wave' : stepIndex === 4 ? 'settled' : 'calm'
  )

  // ROCK-STEADY CENTER-RIGHT SMARTPHONE DEVICE (exact same hierarchy across all 4 steps)
  const phW = 440
  const phH = 860
  const phX = 1080
  const phY = 110

  ctx.save()
  ctx.shadowColor = 'rgba(15, 23, 42, 0.16)'
  ctx.shadowBlur = 46
  ctx.shadowOffsetY = 22
  roundRectPath(ctx, phX, phY, phW, phH, 54)
  ctx.fillStyle = '#0F172A'
  ctx.fill()
  ctx.restore()

  // Inner phone screen
  const scX = phX + 16
  const scY = phY + 16
  const scW = phW - 32
  const scH = phH - 32

  ctx.save()
  roundRectPath(ctx, scX, scY, scW, scH, 42)
  ctx.fillStyle = '#FFFFFF'
  ctx.fill()
  ctx.clip()

  // Consistent Phone Header Bar across all 4 steps
  ctx.fillStyle = '#F8FAFC'
  ctx.fillRect(scX, scY, scW, 108)
  // Dynamic island pill
  roundRectPath(ctx, scX + scW / 2 - 46, scY + 16, 92, 22, 11)
  ctx.fillStyle = '#0F172A'
  ctx.fill()

  ctx.fillStyle = accent
  ctx.font = '700 20px "Space Grotesk", sans-serif'
  ctx.fillText(cfg.brandMark || 'KALAPAY', scX + 28, scY + 78)
  ctx.fillStyle = '#64748B'
  ctx.font = '600 14px "Space Grotesk", sans-serif'
  ctx.textAlign = 'right'
  ctx.fillText('DEMO MODE', scX + scW - 28, scY + 78)
  ctx.textAlign = 'left'

  // Persistent Demo Balance Pill at top of content hierarchy
  roundRectPath(ctx, scX + 24, scY + 128, scW - 48, 72, 16)
  ctx.fillStyle = hexAlpha(accent, 0.08)
  ctx.fill()
  ctx.fillStyle = '#475569'
  ctx.font = '500 14px Inter, sans-serif'
  ctx.fillText('Demo Balance (Privacy-Safe)', scX + 42, scY + 154)
  ctx.fillStyle = '#0F172A'
  ctx.font = '700 24px "Space Grotesk", sans-serif'
  const balText = stepIndex === 4 ? cfg.demoBalance || '₹1,84,500' : '₹1,60,000'
  ctx.fillText(balText, scX + 42, scY + 184)

  // Step-specific screen content inside same anchored layout
  const bodyY = scY + 230
  if (stepIndex === 1) {
    const pFill = easeOutCubic(invLerp(s1.start + 1.0, s1.start + 4.2, t))
    ctx.fillStyle = '#0F172A'
    ctx.font = '700 26px "Space Grotesk", sans-serif'
    ctx.fillText('New Creator Invoice', scX + 28, bodyY + 24)

    const fields = [
      { label: 'CLIENT NAME', val: pFill > 0.25 ? cfg.clientName || 'Studio Aanya (Demo)' : '...' },
      { label: 'PROJECT', val: pFill > 0.55 ? 'Brand Film Direction' : '...' },
      { label: 'INVOICE AMOUNT', val: pFill > 0.8 ? cfg.invoiceAmount || '₹24,500' : '₹0' },
    ]
    fields.forEach((f, idx) => {
      const fy = bodyY + 62 + idx * 108
      ctx.fillStyle = '#64748B'
      ctx.font = '700 13px "Space Grotesk", sans-serif'
      ctx.fillText(f.label, scX + 28, fy)
      roundRectPath(ctx, scX + 28, fy + 16, scW - 56, 62, 14)
      ctx.fillStyle = '#F8FAFC'
      ctx.fill()
      ctx.strokeStyle = '#CBD5E1'
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.fillStyle = '#0F172A'
      ctx.font = `${idx === 2 ? 700 : 500} ${idx === 2 ? 26 : 19}px "Space Grotesk", sans-serif`
      ctx.fillText(f.val, scX + 44, fy + 54)
    })

    roundRectPath(ctx, scX + 28, scY + scH - 104, scW - 56, 64, 16)
    ctx.fillStyle = accent
    ctx.fill()
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '700 20px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Generate Payment Link →', scX + scW / 2, scY + scH - 66)
    ctx.textAlign = 'left'
  } else if (stepIndex === 2) {
    const pSend = easeOutCubic(invLerp(s2.start + 3.2, s2.start + 5.6, t))
    ctx.fillStyle = '#0F172A'
    ctx.font = '700 26px "Space Grotesk", sans-serif'
    ctx.fillText('Ready to Share', scX + 28, bodyY + 24)

    roundRectPath(ctx, scX + 28, bodyY + 58, scW - 56, 252, 22)
    ctx.fillStyle = '#F0FDFA'
    ctx.fill()
    ctx.strokeStyle = hexAlpha(accent, 0.3)
    ctx.lineWidth = 2
    ctx.stroke()

    ctx.fillStyle = accent
    ctx.font = '700 15px "Space Grotesk", sans-serif'
    ctx.fillText('UPI PAYMENT CARD', scX + 52, bodyY + 98)
    ctx.fillStyle = '#0F172A'
    ctx.font = '700 44px "Space Grotesk", sans-serif'
    ctx.fillText(cfg.invoiceAmount || '₹24,500', scX + 52, bodyY + 158)
    ctx.fillStyle = '#475569'
    ctx.font = '500 18px Inter, sans-serif'
    ctx.fillText(`To: ${cfg.clientName || 'Studio Aanya (Demo)'}`, scX + 52, bodyY + 204)
    ctx.fillText('kalapay.demo/inv/4092', scX + 52, bodyY + 236)

    // Sent confirmation pill animating in
    roundRectPath(ctx, scX + 28, bodyY + 344, scW - 56, 62, 16)
    ctx.fillStyle = pSend > 0.5 ? '#0F766E' : '#1E293B'
    ctx.fill()
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '700 19px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(pSend > 0.5 ? '✓ Link Delivered to Client' : 'Send via WhatsApp / Email', scX + scW / 2, bodyY + 382)
    ctx.textAlign = 'left'
  } else if (stepIndex === 3) {
    const pAuth = easeInOutCubic(invLerp(s3.start + 1.4, s3.start + 6.4, t))
    ctx.fillStyle = '#0F172A'
    ctx.font = '700 26px "Space Grotesk", sans-serif'
    ctx.fillText('Client UPI Approval', scX + 28, bodyY + 24)

    ctx.fillStyle = '#64748B'
    ctx.font = '500 17px Inter, sans-serif'
    ctx.fillText('Masked Handle: aanya@demo-upi', scX + 28, bodyY + 60)

    // Deterministic verification progress ring
    const rx = scX + scW / 2
    const ry = bodyY + 215
    ctx.beginPath()
    ctx.arc(rx, ry, 82, 0, Math.PI * 2)
    ctx.strokeStyle = '#E2E8F0'
    ctx.lineWidth = 14
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(rx, ry, 82, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pAuth)
    ctx.strokeStyle = accent
    ctx.lineWidth = 14
    ctx.lineCap = 'round'
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.fillStyle = '#0F172A'
    ctx.font = '700 32px "Space Grotesk", sans-serif'
    ctx.fillText(cfg.invoiceAmount || '₹24,500', rx, ry + 4)
    ctx.fillStyle = accent
    ctx.font = '700 15px "Space Grotesk", sans-serif'
    ctx.fillText(pAuth > 0.92 ? 'AUTHORIZED' : `${Math.round(pAuth * 100)}% VERIFYING`, rx, ry + 38)
    ctx.textAlign = 'left'
  } else {
    const pCheck = easeOutCubic(invLerp(s4.start + 0.3, s4.start + 1.4, t))
    // Specific calm settlement receipt (no generic confetti)
    const rx = scX + scW / 2
    ctx.beginPath()
    ctx.arc(rx, bodyY + 72, 44, 0, Math.PI * 2)
    ctx.fillStyle = hexAlpha(accent, 0.14)
    ctx.fill()
    ctx.strokeStyle = accent
    ctx.lineWidth = 6
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    drawAnimatedPolyline(
      ctx,
      [
        [rx - 18, bodyY + 72],
        [rx - 4, bodyY + 86],
        [rx + 22, bodyY + 58],
      ],
      pCheck
    )

    ctx.textAlign = 'center'
    ctx.fillStyle = accent
    ctx.font = '700 15px "Space Grotesk", sans-serif'
    ctx.fillText('SETTLEMENT COMPLETE', rx, bodyY + 148)

    ctx.fillStyle = '#0F172A'
    ctx.font = '700 46px "Space Grotesk", sans-serif'
    ctx.fillText(cfg.invoiceAmount || '₹24,500', rx, bodyY + 204)

    ctx.fillStyle = '#475569'
    ctx.font = '500 17px Inter, sans-serif'
    ctx.fillText(`From ${cfg.clientName || 'Studio Aanya (Demo)'}`, rx, bodyY + 244)
    ctx.textAlign = 'left'

    // Transaction ledger rows
    const rows = [
      ['Reference', `#${cfg.refCode || 'KP-DEMO-4092'}`],
      ['Rail', 'UPI Instant (Demo)'],
      ['New Demo Balance', cfg.demoBalance || '₹1,84,500'],
    ]
    rows.forEach(([k, v], i) => {
      const ry = bodyY + 300 + i * 54
      ctx.fillStyle = '#64748B'
      ctx.font = '500 16px Inter, sans-serif'
      ctx.fillText(k, scX + 32, ry)
      ctx.fillStyle = '#0F172A'
      ctx.font = '700 17px "Space Grotesk", sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText(v, scX + scW - 32, ry)
      ctx.textAlign = 'left'
    })
  }
  ctx.restore() // end phone screen

  drawDemoBadge(ctx, w, h, cfg.demoLabel || 'DEMO BALANCES ONLY · PRIVACY-SAFE', false)
}

// ============================================================================
// FILM 05: MOUNTAIN BRAND STORY FILM (1920 x 1080 · 45.0s)
// ============================================================================
function renderMountainBrandStory(ctx, w, h, t, cfg, scenes, assets) {
  const s1 = getSceneBounds(scenes, 0, 0, 11.5)
  const s2 = getSceneBounds(scenes, 1, 11.5, 24.0)
  const s3 = getSceneBounds(scenes, 2, 24.0, 35.5)
  const s4 = getSceneBounds(scenes, 3, 35.5, 45.0)

  const accent = cfg.accent || '#D97706'
  const dawnProgress = easeInOutCubic(invLerp(s3.end - 3, s4.start + 4.5, t))

  // Twilight-to-dawn alpine sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, lerpColor('#090E1A', '#172554', dawnProgress))
  sky.addColorStop(0.55, lerpColor('#1E293B', '#7C2D12', dawnProgress * 0.68))
  sky.addColorStop(1, lerpColor('#334155', '#F59E0B', dawnProgress * 0.72))
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)

  // Subtle dawn sun halo rising behind central summit in Scene 4
  if (dawnProgress > 0.05) {
    const sunY = lerp(h * 0.78, h * 0.56, dawnProgress)
    const sunGlow = ctx.createRadialGradient(w / 2, sunY, 20, w / 2, sunY, 560)
    sunGlow.addColorStop(0, `rgba(253, 230, 138, ${0.55 * dawnProgress})`)
    sunGlow.addColorStop(0.5, `rgba(217, 119, 6, ${0.22 * dawnProgress})`)
    sunGlow.addColorStop(1, 'rgba(217, 119, 6, 0)')
    ctx.fillStyle = sunGlow
    ctx.fillRect(0, 0, w, h)
  }

  // Slow cinematic crane pan across 4 layered mountain ridgelines
  const craneY = lerp(24, -18, easeInOutCubic(invLerp(0, s4.end, t)))

  const drawRidge = (peaks, color, offsetY, parallax) => {
    ctx.beginPath()
    ctx.moveTo(0, h)
    peaks.forEach(([px, py]) => {
      ctx.lineTo(px * w, py * h + offsetY + craneY * parallax)
    })
    ctx.lineTo(w, h)
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  }

  drawRidge(
    [[0, 0.74], [0.16, 0.61], [0.33, 0.68], [0.5, 0.52], [0.68, 0.64], [0.85, 0.57], [1, 0.7]],
    lerpColor('#1E293B', '#312E81', dawnProgress * 0.45),
    0,
    0.35
  )
  drawRidge(
    [[0, 0.82], [0.22, 0.66], [0.42, 0.75], [0.58, 0.58], [0.78, 0.71], [1, 0.64]],
    lerpColor('#131C2E', '#1E1B4B', dawnProgress * 0.5),
    12,
    0.6
  )

  // Drifting translucent mist band between mid & foreground peaks
  const mistShift = Math.sin(t * 0.25) * 80
  const mistGrad = ctx.createLinearGradient(0, h * 0.58, 0, h * 0.86)
  mistGrad.addColorStop(0, 'rgba(248, 250, 252, 0)')
  mistGrad.addColorStop(0.5, `rgba(248, 250, 252, ${lerp(0.12, 0.22, dawnProgress)})`)
  mistGrad.addColorStop(1, 'rgba(248, 250, 252, 0)')
  ctx.fillStyle = mistGrad
  ctx.fillRect(mistShift - 100, h * 0.58, w + 200, h * 0.28)

  drawRidge(
    [[0, 0.92], [0.18, 0.76], [0.38, 0.86], [0.64, 0.74], [0.86, 0.84], [1, 0.78]],
    '#090D16',
    20,
    1.0
  )

  // Scene 1: Opening Statement cleanly legible in open sky above peaks
  const pS1In = easeOutCubic(invLerp(s1.start + 0.6, s1.start + 2.4, t))
  const pS1Out = 1 - easeInOutCubic(invLerp(s1.end - 1.8, s1.end, t))
  if (pS1In * pS1Out > 0.01) {
    ctx.save()
    ctx.globalAlpha = pS1In * pS1Out
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#F8FAFC'
    ctx.font = 'italic 68px "Playfair Display", Georgia, serif'
    ctx.fillText(cfg.heroHeadline || 'Great Stories Shouldn’t Live Scattered.', w / 2, h * 0.3)
    ctx.fillStyle = 'rgba(226, 232, 240, 0.82)'
    ctx.font = '400 26px Inter, sans-serif'
    ctx.fillText(cfg.heroSub || 'From fragmented channels to one calm editorial home.', w / 2, h * 0.39)
    ctx.restore()
  }

  // Scene 2 & 3: 6 Scattered Content Cards Converging into Unified Studio Home
  const pCardsEnter = easeOutCubic(invLerp(s2.start, s2.start + 2.8, t))
  const pConverge = easeInOutQuint(invLerp(s3.start + 0.4, s3.start + 5.2, t))
  const pHubFade = 1 - easeInOutCubic(invLerp(s3.end - 2.2, s4.start + 0.4, t))

  if (pCardsEnter > 0.01 && pHubFade > 0.01) {
    const cardsData = [
      { label: 'CAMPAIGNS', img: assets.resort, sx: 260, sy: 240, rot: -0.14 },
      { label: 'AUTOMOTIVE', img: assets.hypercar, sx: 1580, sy: 220, rot: 0.12 },
      { label: 'EDITORIAL', img: assets.fashion, sx: 190, sy: 650, rot: 0.09 },
      { label: 'CULINARY', img: assets.dining, sx: 1640, sy: 670, rot: -0.11 },
      { label: 'JEWELRY', img: assets.diamond, sx: 680, sy: 185, rot: -0.06 },
      { label: 'ARCHITECTURE', img: assets.villa, sx: 1240, sy: 760, rot: 0.08 },
    ]

    // Unified glass hub container fades in as cards converge
    if (pConverge > 0.25) {
      const hubAlpha = easeOutCubic(invLerp(0.25, 0.9, pConverge)) * pHubFade
      ctx.save()
      ctx.globalAlpha = hubAlpha
      const hw = 1080
      const hh = 640
      const hx = w / 2 - hw / 2
      const hy = h / 2 - hh / 2 - 20
      roundRectPath(ctx, hx, hy, hw, hh, 30)
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillStyle = '#F8FAFC'
      ctx.font = '700 22px "Space Grotesk", sans-serif'
      ctx.fillText(cfg.hubTitle || 'SUMMIT STUDIO HOME', hx + 44, hy + 52)
      ctx.fillStyle = accent
      ctx.font = '600 15px "Space Grotesk", sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText('UNIFIED BRAND ARCHIVE', hx + hw - 44, hy + 52)
      ctx.textAlign = 'left'
      ctx.restore()
    }

    cardsData.forEach((c, idx) => {
      const col = idx % 3
      const row = Math.floor(idx / 3)
      const targetX = w / 2 - 330 + col * 330
      const targetY = h / 2 - 115 + row * 248

      // Gentle float while scattered
      const driftX = Math.sin(t * 0.7 + idx * 1.4) * 18 * (1 - pConverge)
      const driftY = Math.cos(t * 0.6 + idx) * 14 * (1 - pConverge)

      const cx = lerp(c.sx + driftX, targetX, pConverge)
      const cy = lerp(c.sy + driftY, targetY, pConverge)
      const rot = lerp(c.rot, 0, pConverge)
      const cw = lerp(260, 296, pConverge)
      const ch = lerp(180, 212, pConverge)

      const itemAppear = easeOutCubic(invLerp(idx * 0.1, idx * 0.1 + 0.45, pCardsEnter))

      ctx.save()
      ctx.globalAlpha = itemAppear * pHubFade
      ctx.translate(cx, cy)
      ctx.rotate(rot)
      ctx.shadowColor = 'rgba(0,0,0,0.42)'
      ctx.shadowBlur = 28
      ctx.shadowOffsetY = 14

      roundRectPath(ctx, -cw / 2, -ch / 2, cw, ch, 18)
      ctx.fillStyle = '#0F172A'
      ctx.fill()
      drawCoverImage(ctx, c.img, -cw / 2, -ch / 2, cw, ch, 18, 1.06)

      // Crisp silhouette label pill (readable, never tiny)
      roundRectPath(ctx, -cw / 2 + 14, ch / 2 - 44, 152, 30, 15)
      ctx.fillStyle = 'rgba(9, 13, 22, 0.82)'
      ctx.fill()
      ctx.fillStyle = '#F8FAFC'
      ctx.font = '700 13px "Space Grotesk", sans-serif'
      ctx.textBaseline = 'middle'
      ctx.fillText(c.label, -cw / 2 + 28, ch / 2 - 28)
      ctx.restore()
    })
  }

  // Scene 4: Unobstructed Landscape + Calm Brand Lockup (ZERO competing UI motion)
  const pLock = easeOutCubic(invLerp(s4.start + 0.6, s4.start + 2.8, t))
  if (pLock > 0.01) {
    ctx.save()
    ctx.globalAlpha = pLock
    ctx.translate(w / 2, h * 0.34)

    // Minimalist mountain chevron brand emblem
    ctx.strokeStyle = '#FDE68A'
    ctx.lineWidth = 5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(-48, 18)
    ctx.lineTo(-10, -34)
    ctx.lineTo(12, -4)
    ctx.lineTo(28, -24)
    ctx.lineTo(54, 18)
    ctx.stroke()

    ctx.textAlign = 'center'
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '700 84px "Space Grotesk", sans-serif'
    ctx.fillText(cfg.brandMark || 'SUMMIT', 0, 108)

    ctx.fillStyle = 'rgba(253, 230, 138, 0.92)'
    ctx.font = 'italic 34px "Playfair Display", Georgia, serif'
    ctx.fillText(cfg.closingTitle || 'Every Story. One Horizon.', 0, 168)
    ctx.restore()
  }

  drawVignette(ctx, w, h, 0.32)
  drawDemoBadge(ctx, w, h, cfg.demoLabel || 'BRAND STORY DEMONSTRATION', true)
}

// ============================================================================
// FILM 06: CINEMATIC ACTION MONTAGE (1920 x 1080 · 2.39:1 Framed · 60.0s)
// ============================================================================
function renderActionMontage(ctx, w, h, t, cfg, scenes, assets) {
  const s1 = getSceneBounds(scenes, 0, 0, 12.0)
  const s2 = getSceneBounds(scenes, 1, 12.0, 25.0)
  const s3 = getSceneBounds(scenes, 2, 25.0, 42.0)
  const s4 = getSceneBounds(scenes, 3, 42.0, 52.0)
  const s5 = getSceneBounds(scenes, 4, 52.0, 60.0)

  const accent = cfg.accent || '#EF4444'
  const cyan = cfg.secondary || '#38BDF8'

  ctx.fillStyle = '#05060A'
  ctx.fillRect(0, 0, w, h)

  const barH = 118 // 2.39:1 cinema scope matte

  ctx.save()
  ctx.beginPath()
  ctx.rect(0, barH, w, h - barH * 2)
  ctx.clip()

  // Unified left-to-right high-velocity directional light streaks helper
  const drawVelocityRibbons = (intensity, speed, yCenter = h * 0.52) => {
    ctx.save()
    for (let i = 0; i < 16; i += 1) {
      const seed = (i * 197.3) % 1
      const rx = ((t * speed * (0.7 + seed * 0.8) + i * 240) % (w + 600)) - 300
      const ry = yCenter + (seed - 0.5) * 520
      const len = 180 + seed * 360
      const grad = ctx.createLinearGradient(rx, ry, rx + len, ry)
      const col = i % 3 === 0 ? cyan : accent
      grad.addColorStop(0, hexAlpha(col, 0))
      grad.addColorStop(0.7, hexAlpha(col, 0.55 * intensity))
      grad.addColorStop(1, `rgba(255,255,255,${0.85 * intensity})`)
      ctx.strokeStyle = grad
      ctx.lineWidth = i % 4 === 0 ? 4 : 2
      ctx.beginPath()
      ctx.moveTo(rx, ry)
      ctx.lineTo(rx + len, ry)
      ctx.stroke()
    }
    ctx.restore()
  }

  // --- SCENE 1: Opening World & Dominant Motion Vector (0..12s) ---
  if (t < s2.start) {
    const p = invLerp(s1.start, s1.end, t)
    const grad = ctx.createRadialGradient(w * lerp(0.25, 0.72, p), h * 0.52, 40, w / 2, h / 2, 920)
    grad.addColorStop(0, hexAlpha(accent, 0.28))
    grad.addColorStop(0.55, '#0B0F1A')
    grad.addColorStop(1, '#040508')
    ctx.fillStyle = grad
    ctx.fillRect(0, barH, w, h - barH * 2)

    drawVelocityRibbons(0.9, 860)

    // Opening title sweeping right with velocity
    ctx.save()
    ctx.globalAlpha = easeOutCubic(invLerp(0.8, 2.5, t)) * (1 - invLerp(s1.end - 1.2, s1.end, t))
    ctx.textAlign = 'center'
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '900 104px "Anton", "Space Grotesk", sans-serif'
    ctx.fillText(cfg.heroHeadline || 'MOMENTUM NEVER BREAKS.', w / 2 + lerp(-40, 28, p), h / 2 + 12)
    ctx.fillStyle = accent
    ctx.font = '700 22px "Space Grotesk", sans-serif'
    ctx.fillText('ACT I  ·  DIRECTIONAL VECTOR ESTABLISH  →', w / 2, h / 2 + 86)
    ctx.restore()
  }
  // --- SCENE 2: Athlete Propulsion Match-Cut (12..25s) ---
  else if (t < s3.start) {
    const p = invLerp(s2.start, s2.end, t)
    const panX = lerp(-90, 90, easeInOutCubic(p))
    drawCoverImage(ctx, assets.athlete, 0, barH, w, h - barH * 2, 0, lerp(1.08, 1.22, p), panX, 0)

    // Cohesive anamorphic crimson/cyan color grade
    const grade = ctx.createLinearGradient(0, barH, w, h - barH)
    grade.addColorStop(0, 'rgba(5, 6, 10, 0.52)')
    grade.addColorStop(0.6, hexAlpha(accent, 0.16))
    grade.addColorStop(1, hexAlpha(cyan, 0.24))
    ctx.fillStyle = grade
    ctx.fillRect(0, barH, w, h - barH * 2)

    drawVelocityRibbons(0.85, 1180)

    ctx.fillStyle = '#FFFFFF'
    ctx.font = '900 76px "Anton", "Space Grotesk", sans-serif'
    ctx.fillText('HUMAN PROPULSION', 110 + p * 50, h - barH - 76)
    ctx.fillStyle = cyan
    ctx.font = '700 20px "Space Grotesk", sans-serif'
    ctx.fillText('MATCH-CUT VECTOR  ·  LEFT → RIGHT MOMENTUM', 110 + p * 50, h - barH - 36)
  }
  // --- SCENE 3: Hypercar High-Speed Highway Sprint Match-Cut (25..42s) ---
  else if (t < s4.start) {
    const p = invLerp(s3.start, s3.end, t)

    // Perspective lit tunnel highway background
    const roadY = h * 0.62
    const tunnelGrad = ctx.createLinearGradient(0, barH, 0, h - barH)
    tunnelGrad.addColorStop(0, '#05070D')
    tunnelGrad.addColorStop(0.55, '#111827')
    tunnelGrad.addColorStop(1, '#090B10')
    ctx.fillStyle = tunnelGrad
    ctx.fillRect(0, barH, w, h - barH * 2)

    // Sweeping overhead tunnel light bars racing rightward
    for (let i = 0; i < 8; i += 1) {
      const lx = ((w - ((t * 1450 + i * 320) % (w + 400))) + 200)
      ctx.fillStyle = 'rgba(226, 232, 240, 0.18)'
      ctx.beginPath()
      ctx.moveTo(lx, barH)
      ctx.lineTo(lx + 90, barH)
      ctx.lineTo(lx + 30, roadY)
      ctx.lineTo(lx - 40, roadY)
      ctx.closePath()
      ctx.fill()
    }

    // Rushing highway lane dashes below car
    for (let i = 0; i < 12; i += 1) {
      const dx = ((w - ((t * 1950 + i * 220) % (w + 300))) + 100)
      ctx.fillStyle = 'rgba(255,255,255,0.45)'
      ctx.fillRect(dx, roadY + 135, 110, 6)
    }

    // Hypercar image with realistic chassis vibration & rightward tracking surge
    const vibY = Math.sin(t * 42) * 2.5
    const carZoom = lerp(1.06, 1.18, easeInOutCubic(p))
    drawCoverImage(ctx, assets.hypercar, 0, barH, w, h - barH * 2, 0, carZoom, lerp(-45, 55, p), vibY)

    // Headlight beam & aero streaks
    const beam = ctx.createLinearGradient(w * 0.25, h * 0.56, 0, h * 0.64)
    beam.addColorStop(0, 'rgba(224, 242, 254, 0.34)')
    beam.addColorStop(1, 'rgba(224, 242, 254, 0)')
    ctx.fillStyle = beam
    ctx.beginPath()
    ctx.moveTo(w * 0.25, h * 0.54)
    ctx.lineTo(0, h * 0.44)
    ctx.lineTo(0, h * 0.74)
    ctx.lineTo(w * 0.25, h * 0.62)
    ctx.closePath()
    ctx.fill()

    drawVelocityRibbons(1.0, 1850, h * 0.56)

    // Live Cinema Telemetry HUD
    const speedVal = Math.round(lerp(184, 318, easeOutCubic(p)))
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '900 84px "Anton", "Space Grotesk", sans-serif'
    ctx.fillText(`${speedVal} KM/H`, 110, h - barH - 64)
    ctx.fillStyle = accent
    ctx.font = '700 20px "Space Grotesk", sans-serif'
    ctx.fillText('ACT III  ·  HIGHWAY DIRECTIONAL MATCH-CUT', 110, h - barH - 24)
  }
  // --- SCENE 4: Horizon & Arena Climax (42..52s) ---
  else if (t < s5.start) {
    const p = invLerp(s4.start, s4.end, t)
    const useArena = p > 0.5
    const img = useArena ? assets.arena : assets.horizon
    const subP = useArena ? (p - 0.5) * 2 : p * 2
    drawCoverImage(ctx, img, 0, barH, w, h - barH * 2, 0, lerp(1.08, 1.2, subP), lerp(-55, 55, subP), 0)

    const tint = ctx.createLinearGradient(0, barH, w, h - barH)
    tint.addColorStop(0, 'rgba(5,6,10,0.46)')
    tint.addColorStop(1, hexAlpha(accent, 0.22))
    ctx.fillStyle = tint
    ctx.fillRect(0, barH, w, h - barH * 2)

    drawVelocityRibbons(0.85, 1320)

    ctx.textAlign = 'center'
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '900 92px "Anton", "Space Grotesk", sans-serif'
    ctx.fillText('SCALE MEETS MOTION', w / 2, h / 2 + 12)
    ctx.textAlign = 'left'
  }
  // --- SCENE 5: Return to Opening World & Closing Slate (52..60s) ---
  else {
    const p = invLerp(s5.start, s5.end, t)
    const grad = ctx.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, 860)
    grad.addColorStop(0, hexAlpha(accent, 0.2))
    grad.addColorStop(1, '#040508')
    ctx.fillStyle = grad
    ctx.fillRect(0, barH, w, h - barH * 2)

    // Single glowing underline ribbon settles cleanly below title
    const lineW = lerp(0, 740, easeOutQuart(invLerp(0, 0.35, p)))
    const lineGrad = ctx.createLinearGradient(w / 2 - lineW / 2, 0, w / 2 + lineW / 2, 0)
    lineGrad.addColorStop(0, hexAlpha(cyan, 0))
    lineGrad.addColorStop(0.5, accent)
    lineGrad.addColorStop(1, hexAlpha(cyan, 0))
    ctx.fillStyle = lineGrad
    ctx.fillRect(w / 2 - lineW / 2, h / 2 + 48, lineW, 4)

    ctx.textAlign = 'center'
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '900 84px "Anton", "Space Grotesk", sans-serif'
    ctx.fillText(cfg.closingTitle || 'DIRECTED FOR PURE VELOCITY.', w / 2, h / 2 + 16)

    ctx.fillStyle = 'rgba(226, 232, 240, 0.78)'
    ctx.font = '700 22px "Space Grotesk", sans-serif'
    ctx.fillText(`${cfg.brandMark || 'M EXPERIENCE FILMS'}  ·  SILENT CUT REVIEW`, w / 2, h / 2 + 94)
    ctx.textAlign = 'left'
  }

  // Directional whip-flash across cut boundaries
  ;[s2.start, s3.start, s4.start, s5.start].forEach((cutT) => {
    const dist = Math.abs(t - cutT)
    if (dist < 0.24) {
      const flash = 1 - dist / 0.24
      const whipX = lerp(-200, w + 200, (t - (cutT - 0.24)) / 0.48)
      const wGrad = ctx.createLinearGradient(whipX - 240, 0, whipX + 240, 0)
      wGrad.addColorStop(0, 'rgba(255,255,255,0)')
      wGrad.addColorStop(0.5, `rgba(255,255,255,${0.7 * flash})`)
      wGrad.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = wGrad
      ctx.fillRect(0, barH, w, h - barH * 2)
    }
  })

  ctx.restore() // end 2.39:1 clip

  // Anamorphic Letterbox Bars + Slate Metadata
  ctx.fillStyle = '#030406'
  ctx.fillRect(0, 0, w, barH)
  ctx.fillRect(0, h - barH, w, barH)

  ctx.fillStyle = 'rgba(248, 250, 252, 0.65)'
  ctx.font = '600 18px "Space Grotesk", monospace'
  ctx.fillText(`TC 00:${String(Math.floor(t)).padStart(2, '0')}:${String(Math.floor((t % 1) * 30)).padStart(2, '0')}  ·  2.39:1 SCOPE`, 64, 68)
  ctx.textAlign = 'right'
  ctx.fillText(cfg.brandMark || 'M EXPERIENCE FILMS', w - 64, 68)
  ctx.textAlign = 'left'

  drawDemoBadge(ctx, w, h, cfg.demoLabel || 'SILENT CUT REVIEW', true)
}

// ============================================================================
// FILM 07: SCREEN MIRRORING MASCOT DEMO (1920 x 1080 · 40.0s)
// ============================================================================
function drawMirroredContent(ctx, x, y, w, h, state, assets, accent, isDesktop) {
  ctx.save()
  roundRectPath(ctx, x, y, w, h, isDesktop ? 16 : 28)
  ctx.fillStyle = '#0F172A'
  ctx.fill()
  ctx.clip()

  if (!state.connected && isDesktop) {
    // Waiting desktop state before mirror handshake
    ctx.fillStyle = '#1E293B'
    ctx.fillRect(x, y, w, h)
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(248,250,252,0.5)'
    ctx.font = '600 26px "Space Grotesk", sans-serif'
    ctx.fillText('CastBeam Receiver Ready', x + w / 2, y + h / 2 - 12)
    ctx.font = '400 18px Inter, sans-serif'
    ctx.fillText('Waiting for mobile source...', x + w / 2, y + h / 2 + 24)
    ctx.textAlign = 'left'
    ctx.restore()
    return
  }

  // Exact same slide state rendered onto BOTH source phone & destination desktop!
  const slides = [
    { title: 'Aaranya Coastal Villa', tag: 'HOSPITALITY', img: assets.resort },
    { title: 'Zaveri 2.8ct Solitaire', tag: 'ATELIER', img: assets.diamond },
    { title: 'Saffron & Ash Tasting', tag: 'CULINARY', img: assets.dining },
  ]
  const slide = slides[state.slideIndex] || slides[0]

  drawCoverImage(ctx, slide.img, x, y, w, h, 0, 1.04 + state.zoom * 0.08, state.panX, 0)

  const grad = ctx.createLinearGradient(x, y, x, y + h)
  grad.addColorStop(0, 'rgba(9,13,22,0.52)')
  grad.addColorStop(0.5, 'rgba(9,13,22,0.12)')
  grad.addColorStop(1, 'rgba(9,13,22,0.84)')
  ctx.fillStyle = grad
  ctx.fillRect(x, y, w, h)

  // Synchronized LIVE MIRROR top status pill
  const pad = isDesktop ? 28 : 16
  roundRectPath(ctx, x + pad, y + pad, isDesktop ? 236 : 168, isDesktop ? 36 : 28, 18)
  ctx.fillStyle = state.connected ? hexAlpha(accent, 0.92) : 'rgba(15,23,42,0.75)'
  ctx.fill()
  ctx.fillStyle = '#FFFFFF'
  ctx.font = `700 ${isDesktop ? 14 : 11}px "Space Grotesk", sans-serif`
  ctx.textBaseline = 'middle'
  ctx.fillText(
    state.connected ? '● LIVE MIRROR SYNC' : 'TAP CAST TO MIRROR',
    x + pad + (isDesktop ? 18 : 14),
    y + pad + (isDesktop ? 19 : 15)
  )

  // Synchronized slide text
  ctx.fillStyle = 'rgba(255,255,255,0.78)'
  ctx.font = `700 ${isDesktop ? 15 : 11}px "Space Grotesk", sans-serif`
  ctx.fillText(`SLIDE 0${state.slideIndex + 1} · ${slide.tag}`, x + pad, y + h - (isDesktop ? 74 : 58))

  ctx.fillStyle = '#FFFFFF'
  ctx.font = `700 ${isDesktop ? 36 : 21}px "Space Grotesk", sans-serif`
  ctx.fillText(slide.title, x + pad, y + h - (isDesktop ? 38 : 30))

  // Interactive Cast button visible on phone before connect
  if (!state.connected && !isDesktop) {
    roundRectPath(ctx, x + 28, y + h / 2 - 24, w - 56, 48, 24)
    ctx.fillStyle = accent
    ctx.fill()
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '700 16px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Cast Now →', x + w / 2, y + h / 2 + 1)
    ctx.textAlign = 'left'
  }

  ctx.restore()
}

function renderScreenMirroringDemo(ctx, w, h, t, cfg, scenes, assets) {
  const s2 = getSceneBounds(scenes, 1, 9.5, 19.0)
  const s3 = getSceneBounds(scenes, 2, 19.0, 31.0)
  const s4 = getSceneBounds(scenes, 3, 31.0, 40.0)

  const accent = cfg.accent || '#7C3AED'
  const sky = cfg.secondary || '#0EA5E9'

  // Bright minimalist studio backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, h)
  bg.addColorStop(0, cfg.bg || '#F5F3FF')
  bg.addColorStop(0.74, '#EDE9FE')
  bg.addColorStop(1, '#E2E8F0')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Slight upward stage lift in Scene 4 to reveal capability badges cleanly
  const pBadges = easeInOutCubic(invLerp(s4.start, s4.start + 1.4, t))
  const stageLift = lerp(0, -74, pBadges)

  // Top Header
  ctx.save()
  ctx.textAlign = 'center'
  ctx.fillStyle = accent
  ctx.font = '700 18px "Space Grotesk", sans-serif'
  ctx.fillText(`${cfg.brandMark || 'CASTBEAM'}  ·  SYNCHRONIZED DEVICE MIRROR`, w / 2, 74)
  ctx.fillStyle = '#1E1B4B'
  ctx.font = '700 54px "Space Grotesk", sans-serif'
  ctx.fillText(
    t >= s4.start ? cfg.closingTitle || 'Phone to Studio Display, In Sync.' : cfg.heroHeadline || 'Tap Once. Mirror Everything Live.',
    w / 2,
    134
  )
  ctx.restore()

  // Real-world wooden/stone studio desk surface
  const deskY = 768 + stageLift
  ctx.fillStyle = '#FFFFFF'
  roundRectPath(ctx, 96, deskY, w - 192, 26, 13)
  ctx.fill()
  ctx.fillStyle = 'rgba(30, 27, 75, 0.08)'
  ctx.fillRect(140, deskY + 26, w - 280, 12)

  // Shared deterministic mirrored screen state
  const connected = t >= s2.start + 1.8
  let slideIndex = 0
  let zoom = 0
  let panX = 0
  if (t >= s3.start && t < s3.end) {
    const p3 = invLerp(s3.start, s3.end, t)
    slideIndex = Math.min(2, Math.floor(p3 * 3))
    const localSlideP = (p3 * 3) % 1
    zoom = easeOutCubic(localSlideP)
    panX = lerp(-12, 12, localSlideP)
  } else if (t >= s3.end) {
    slideIndex = 2
    zoom = 0.65
  }
  const sharedState = { connected, slideIndex, zoom, panX }

  // 1) Friendly Desk Mascot standing clearly to the LEFT of the phone (never obscuring screen!)
  drawFriendlyMascot(ctx, 250, deskY - 122, t, accent, connected ? 'settled' : 'wave')

  // 2) Source Smartphone (Left-Center, completely unobstructed)
  const phoneW = 248
  const phoneH = 472
  const phoneX = 430
  const phoneY = deskY - phoneH - 12

  ctx.save()
  ctx.shadowColor = 'rgba(30, 27, 75, 0.18)'
  ctx.shadowBlur = 32
  ctx.shadowOffsetY = 16
  roundRectPath(ctx, phoneX, phoneY, phoneW, phoneH, 36)
  ctx.fillStyle = '#0F172A'
  ctx.fill()
  ctx.restore()

  drawMirroredContent(
    ctx,
    phoneX + 10,
    phoneY + 10,
    phoneW - 20,
    phoneH - 20,
    sharedState,
    assets,
    accent,
    false
  )

  // Source label under phone
  ctx.fillStyle = '#475569'
  ctx.font = '700 15px "Space Grotesk", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('SOURCE · PHONE', phoneX + phoneW / 2, deskY + 58)

  // 3) Destination Desktop Display (Right side)
  const monW = 820
  const monH = 492
  const monX = 940
  const monY = deskY - monH - 58

  // Desktop stand
  ctx.fillStyle = '#CBD5E1'
  ctx.fillRect(monX + monW / 2 - 42, monY + monH, 84, 56)
  roundRectPath(ctx, monX + monW / 2 - 124, deskY - 14, 248, 14, 7)
  ctx.fillStyle = '#94A3B8'
  ctx.fill()

  ctx.save()
  ctx.shadowColor = 'rgba(30, 27, 75, 0.18)'
  ctx.shadowBlur = 42
  ctx.shadowOffsetY = 20
  roundRectPath(ctx, monX, monY, monW, monH, 24)
  ctx.fillStyle = '#0F172A'
  ctx.fill()
  ctx.restore()

  drawMirroredContent(
    ctx,
    monX + 16,
    monY + 16,
    monW - 32,
    monH - 32,
    sharedState,
    assets,
    accent,
    true
  )

  ctx.fillStyle = '#475569'
  ctx.font = '700 15px "Space Grotesk", sans-serif'
  ctx.fillText('DESTINATION · DESKTOP STUDIO DISPLAY', monX + monW / 2, deskY + 58)
  ctx.textAlign = 'left'

  // Animated Wireless Mirror Beam connecting Phone → Desktop
  if (t >= s2.start + 0.4) {
    const beamP = easeOutCubic(invLerp(s2.start + 0.4, s2.start + 2.0, t))
    const startX = phoneX + phoneW + 16
    const startY = phoneY + phoneH * 0.46
    const endX = monX - 16
    const endY = monY + monH * 0.46

    ctx.save()
    ctx.strokeStyle = hexAlpha(sky, 0.55)
    ctx.lineWidth = 4
    ctx.setLineDash([12, 10])
    ctx.lineDashOffset = -t * 75
    ctx.beginPath()
    ctx.moveTo(startX, startY)
    ctx.quadraticCurveTo((startX + endX) / 2, startY - 68, lerp(startX, endX, beamP), lerp(startY, endY, beamP))
    ctx.stroke()
    ctx.setLineDash([])

    // Traveling glowing packet dot along beam
    const pkt = (t * 0.9) % 1
    const qx = (1 - pkt) ** 2 * startX + 2 * (1 - pkt) * pkt * ((startX + endX) / 2) + pkt ** 2 * endX
    const qy = (1 - pkt) ** 2 * startY + 2 * (1 - pkt) * pkt * (startY - 68) + pkt ** 2 * endY
    if (beamP > 0.9) {
      ctx.fillStyle = accent
      ctx.beginPath()
      ctx.arc(qx, qy, 8, 0, Math.PI * 2)
      ctx.fill()

      roundRectPath(ctx, (startX + endX) / 2 - 74, startY - 74, 148, 34, 17)
      ctx.fillStyle = '#FFFFFF'
      ctx.fill()
      ctx.strokeStyle = hexAlpha(accent, 0.35)
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.fillStyle = accent
      ctx.font = '700 13px "Space Grotesk", sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('1:1 SYNC ACTIVE', (startX + endX) / 2, startY - 52)
      ctx.textAlign = 'left'
    }
    ctx.restore()
  }

  // Scene 4: 3 Verified Capability Badges appearing cleanly AFTER mirroring is clear
  if (pBadges > 0.01) {
    const badges = [
      { title: cfg.badge1 || '1080p60 Preview Mode', sub: 'Crisp display scaling' },
      { title: cfg.badge2 || 'Local Wi-Fi & USB-C', sub: 'No external cloud relay' },
      { title: cfg.badge3 || 'Zero Watermark UI', sub: 'Clean client presentations' },
    ]
    badges.forEach((b, idx) => {
      const bp = easeOutCubic(invLerp(idx * 0.18, idx * 0.18 + 0.6, pBadges))
      const bw = 420
      const bh = 110
      const bx = 260 + idx * 490
      const by = 856 + lerp(44, 0, bp)
      ctx.save()
      ctx.globalAlpha = bp
      ctx.shadowColor = 'rgba(30, 27, 75, 0.09)'
      ctx.shadowBlur = 22
      ctx.shadowOffsetY = 10
      roundRectPath(ctx, bx, by, bw, bh, 20)
      ctx.fillStyle = '#FFFFFF'
      ctx.fill()
      ctx.shadowColor = 'transparent'
      ctx.strokeStyle = hexAlpha(accent, 0.22)
      ctx.lineWidth = 1.5
      ctx.stroke()

      ctx.fillStyle = accent
      ctx.beginPath()
      ctx.arc(bx + 36, by + 55, 14, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '700 15px "Space Grotesk", sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('✓', bx + 36, by + 60)
      ctx.textAlign = 'left'

      ctx.fillStyle = '#1E1B4B'
      ctx.font = '700 22px "Space Grotesk", sans-serif'
      ctx.fillText(b.title, bx + 68, by + 48)
      ctx.fillStyle = '#64748B'
      ctx.font = '400 17px Inter, sans-serif'
      ctx.fillText(b.sub, bx + 68, by + 78)
      ctx.restore()
    })
  }

  drawDemoBadge(ctx, w, h, cfg.demoLabel || 'SYNCHRONIZED DEMO STATE', false)
}

export function renderFilmFrame(slug, ctx, w, h, t, cfg, scenes, assets) {
  ctx.clearRect(0, 0, w, h)
  switch (slug) {
    case 'landing-flyover':
      renderLandingFlyover(ctx, w, h, t, cfg, scenes, assets)
      break
    case 'app-motion-reel':
      renderAppMotionReel(ctx, w, h, t, cfg, scenes, assets)
      break
    case 'city-line-story':
      renderCityLineStory(ctx, w, h, t, cfg, scenes)
      break
    case 'pastel-payment':
      renderPastelPayment(ctx, w, h, t, cfg, scenes)
      break
    case 'mountain-brand-story':
      renderMountainBrandStory(ctx, w, h, t, cfg, scenes, assets)
      break
    case 'cinematic-action-montage':
      renderActionMontage(ctx, w, h, t, cfg, scenes, assets)
      break
    case 'screen-mirroring-demo':
      renderScreenMirroringDemo(ctx, w, h, t, cfg, scenes, assets)
      break
    default:
      renderLandingFlyover(ctx, w, h, t, cfg, scenes, assets)
  }
}
