import React from 'react'
import { INDUSTRY_DEMOS } from './demosData'

/**
 * Genuine photorealistic miniature website hero previews matching each site's exact
 * studio photography, unique display typography, color palette, and INR price anchor.
 */
export default function LiveMiniPreview({ id, previewImage }) {
  const demo = INDUSTRY_DEMOS.find((d) => d.id === id) || INDUSTRY_DEMOS[0]
  const img = previewImage || demo.previewImage
  const isLight = demo.lightChrome

  return (
    <div className="mxlp" style={{ background: demo.surface, color: isLight ? '#FFFFFF' : demo.textColor }}>
      <img src={img} alt={demo.title} className="mxlp__photo" loading="lazy" decoding="async" />
      <div
        className="mxlp__scrim"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,9,13,0.45) 0%, rgba(8,9,13,0.16) 44%, rgba(8,9,13,0.88) 100%)',
        }}
      />

      <div className="mxlp__top" style={{ color: 'rgba(255,255,255,0.88)' }}>
        <span>{demo.brand}</span>
        <span style={{ color: demo.accent === '#111111' ? '#FFFFFF' : demo.accent }}>
          {demo.priceRange}
        </span>
      </div>

      <div className="mxlp__bottom">
        <div
          style={{
            fontFamily: demo.fontFamily,
            fontSize: 'clamp(1.15rem, 1.9vw, 1.55rem)',
            lineHeight: 1.02,
            color: '#FFFFFF',
            textShadow: '0 4px 18px rgba(0,0,0,0.45)',
          }}
        >
          {demo.heroLine}
        </div>
      </div>
    </div>
  )
}
