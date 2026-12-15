/** IMFORCE mark (same file as the favicon) with the Talent One wordmark. */
export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img src="/favicon.svg" alt="" width={36} height={36} className="size-9 shrink-0" />
      <div className="leading-none">
        <div className="font-heading text-[18px] font-semibold tracking-[-0.01em] text-navy">Talent One</div>
        <div className="mt-1 text-[10px] font-semibold tracking-[0.14em] text-ink-muted uppercase">by Imforce</div>
      </div>
    </div>
  )
}
