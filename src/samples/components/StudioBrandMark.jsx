export default function StudioBrandMark({ accent = '#D9A773', subtitle = '' }) {
  return (
    <div className="mxs-brand-mark">
      <span
        className="mxs-brand-mark__emblem"
        style={{ borderColor: accent, color: accent }}
        aria-hidden="true"
      >
        M
      </span>
      <div className="mxs-brand-mark__copy">
        <strong>M EXPERIENCE STUDIO</strong>
        {subtitle ? <span style={{ color: accent }}>{subtitle}</span> : null}
      </div>
    </div>
  )
}
