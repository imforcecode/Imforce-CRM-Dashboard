import { Input, Label, Text, TextArea, TextField } from 'react-aria-components'

interface TextFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  description?: string
  multiline?: boolean
  isRequired?: boolean
  type?: 'text' | 'email'
  autoFocus?: boolean
}

const control =
  'w-full rounded-xl border border-input bg-white px-3 text-sm text-ink outline-none focus:border-brand focus:ring-3 focus:ring-brand/20'

export function Field({ label, value, onChange, description, multiline, isRequired, type = 'text', autoFocus }: TextFieldProps) {
  return (
    <TextField
      value={value}
      onChange={onChange}
      isRequired={isRequired}
      type={type}
      autoFocus={autoFocus}
      className="flex flex-col gap-1.5"
    >
      <Label className="text-sm font-medium text-ink-soft">{label}</Label>
      {multiline ? <TextArea rows={3} className={`${control} py-2`} /> : <Input className={`${control} h-11`} />}
      {description ? (
        <Text slot="description" className="text-xs text-ink-muted">
          {description}
        </Text>
      ) : null}
    </TextField>
  )
}
