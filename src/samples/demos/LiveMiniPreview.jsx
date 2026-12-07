import React from 'react'
import { COMMERCIAL_CAMPAIGNS, INDUSTRY_DEMOS } from './demosData'

const ALL_PREVIEWS = [...COMMERCIAL_CAMPAIGNS, ...INDUSTRY_DEMOS]

/**
 * Genuine photorealistic miniature website hero previews matching each site's exact
 * studio photography, unique display typography, high-contrast price pill, and motion.
 */
export default function LiveMiniPreview({ id, previewImage }) {
  const demo = ALL_PREVIEWS.find((d) => d.id === id) || COMMERCIAL_CAMPAIGNS[0]
  const img = previewImage || demo.previewImage

  return (
    <div className="mxlp" style={{ background: demo.surface, color: '#FFFFFF' }}>
      <img src={img} alt={demo.title} className="mxlp__photo" loading="lazy" decoding="async" />
      <div
        className="mxlp__scrim"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,9,14,0.52) 0%, rgba(8,9,14,0.12) 45%, rgba(8,9,14,0.9) 100%)',
        }}
      />

      <div className="mxlp__top" style={{ color: '#FFFFFF', alignItems: 'center' }}>
        <span style={{ textShadow: '0 2px 8px rgba(0,0,0,0.55)' }}>{demo.brand}</span>
        <span
          style={{
            padding: '0.2rem 0.55rem',
            borderRadius: '999px',
            background: 'rgba(10,12,18,0.72)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.22)',
            color: '#FFFFFF',
            fontSize: '0.56rem',
            fontWeight: 700,
          }}
        >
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
            textShadow: '0 4px 18px rgba(0,0,0,0.55)',
          }}
        >
          {demo.heroLine}
        </div>
      </div>
    </div>
  )
}
