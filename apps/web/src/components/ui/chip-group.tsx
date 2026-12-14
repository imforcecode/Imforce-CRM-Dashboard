import { Label, Radio, RadioGroup } from 'react-aria-components'

interface ChipGroupProps {
  label: string
  options: readonly string[]
  value: string
  onChange: (value: string) => void
}

/** A single-choice group drawn as pill chips. The chosen chip turns blue. */
export function ChipGroup({ label, options, value, onChange }: ChipGroupProps) {
  return (
    <RadioGroup value={value} onChange={onChange} orientation="horizontal" className="flex flex-col gap-2">
      <Label className="text-sm font-medium text-ink-soft">{label}</Label>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <Radio
            key={o}
            value={o}
            className="flex min-h-9 cursor-pointer items-center rounded-full border border-input bg-white px-3.5 text-sm text-ink outline-none data-[focus-visible]:ring-3 data-[focus-visible]:ring-brand/30 data-[selected]:border-brand data-[selected]:bg-brand data-[selected]:font-semibold data-[selected]:text-white"
          >
            {o}
          </Radio>
        ))}
      </div>
    </RadioGroup>
  )
}
