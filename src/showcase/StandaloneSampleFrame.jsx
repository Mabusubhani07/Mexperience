import { ArrowLeft, ExternalLink } from 'lucide-react'
import { SHOWCASE_SITES } from './showcaseData'

export default function StandaloneSampleFrame({ sample, onNavigatePath }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#050609', overflow: 'hidden' }}>
      <iframe
        src={sample.standaloneUrl}
        title={`${sample.title} — Interactive Website Sample`}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
        }}
        allow="autoplay; fullscreen"
      />

      {/* Compact unobtrusive sample return bar pinned top-center/bottom-left */}
      <div
        style={{
          position: 'fixed',
          bottom: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.32rem 0.55rem',
          borderRadius: 999,
          background: 'rgba(10, 12, 18, 0.78)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
          fontFamily: '"Space Grotesk", sans-serif',
        }}
      >
        <button
          type="button"
          onClick={() => onNavigatePath('/samples')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.28rem 0.65rem',
            borderRadius: 999,
            border: 'none',
            background: 'rgba(255,255,255,0.1)',
            color: '#fff',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={12} aria-hidden="true" />
          <span>Samples</span>
        </button>

        {SHOWCASE_SITES.map((s) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => onNavigatePath(s.path)}
            title={`${s.number} · ${s.title}`}
            style={{
              padding: '0.26rem 0.55rem',
              borderRadius: 999,
              border: 'none',
              background: s.slug === sample.slug ? '#f5c663' : 'transparent',
              color: s.slug === sample.slug ? '#0b0907' : 'rgba(255,255,255,0.75)',
              fontSize: '0.7rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.number}
          </button>
        ))}

        <a
          href={sample.standaloneUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Open standalone HTML in new tab"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '0.28rem 0.45rem',
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
