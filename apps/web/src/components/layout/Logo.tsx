export function Logo() {
  return (
    <div className="flex min-w-[200px] items-center gap-3">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="none" stroke="#1f5fc4" strokeWidth="3" strokeDasharray="20 4" />
        <circle cx="20" cy="16" r="5" fill="#1f5fc4" />
        <path d="M10.5 29c2-5 5.5-7 9.5-7s7.5 2 9.5 7" fill="#1f5fc4" />
      </svg>
      <div className="leading-tight">
        <div className="font-heading text-[19px] font-semibold text-ink">Talent One</div>
        <div className="text-[11px] tracking-[0.04em] text-ink-muted">by IMFORCE</div>
      </div>
    </div>
  )
}
