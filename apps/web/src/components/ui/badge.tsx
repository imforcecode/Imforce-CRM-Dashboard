import { cn } from '@/lib/utils'

const TONES = {
  good: 'bg-[#e3f1e6] text-[#1d5e2c]',
  info: 'bg-brand-soft text-navy',
  warn: 'bg-[#fbeedb] text-[#7a4a0c]',
  bad: 'bg-[#fbe4e1] text-[#8f2116]',
  plain: 'bg-sand text-ink-soft',
} as const

type Tone = keyof typeof TONES

/** Picks a colour from the words in a status, so sample data needs no extra field. */
function toneFor(text: string): Tone {
  const t = text.toLowerCase()
  if (/(done|live|active|approved|on track|available|^on$)/.test(t)) return 'good'
  if (/(behind|overdue|closed|removed|failed)/.test(t)) return 'bad'
  if (/(waiting|draft|invited|processing|pending)/.test(t)) return 'warn'
  if (/(sending|interviewing|proposal|meeting|new)/.test(t)) return 'info'
  return 'plain'
}

export function StatusBadge({ text, tone }: { text: string; tone?: Tone }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        TONES[tone ?? toneFor(text)],
      )}
    >
      {text}
    </span>
  )
}
