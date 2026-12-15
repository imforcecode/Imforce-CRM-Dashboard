import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { Dialog, Heading, Modal, ModalOverlay } from 'react-aria-components'
import { Button } from '@/components/ui/button'

interface Message {
  id: number
  from: 'me' | 'talente'
  text: string
}

const WELCOME: Message = {
  id: 0,
  from: 'talente',
  text: "Hi, I'm Talente. Ask me about candidates, jobs or how to use Talent One.",
}

/** "Ask Talente" chatbot button, on every screen. UI only: replies are canned. */
export function AskTalente() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([WELCOME])
  const [draft, setDraft] = useState('')
  const listEnd = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listEnd.current?.scrollIntoView({ block: 'end' })
  }, [messages, open])

  const send = () => {
    const text = draft.trim()
    if (!text) return
    setMessages((m) => [
      ...m,
      { id: m.length, from: 'me', text },
      { id: m.length + 1, from: 'talente', text: "I'm not connected yet. Once I am, I'll answer here and hand over to a person when I'm not sure." },
    ])
    setDraft('')
  }

  return (
    <>
      <Button
        onPress={() => setOpen(true)}
        className="fixed right-6 bottom-6 z-40 h-11 rounded-full bg-navy px-5 text-sm font-semibold shadow-[0_6px_20px_rgba(15,42,92,.28)] hover:bg-navy/90"
      >
        <MessageCircle aria-hidden className="size-[18px]!" /> Ask Talente
      </Button>
      <ModalOverlay isOpen={open} onOpenChange={setOpen} isDismissable className="fixed inset-0 z-50 bg-ink/20">
        <Modal className="fixed right-4 bottom-4 flex h-[min(560px,calc(100vh-2rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-xl outline-none">
          <Dialog className="flex h-full flex-col outline-none">
            <div className="flex items-center justify-between border-b border-line-soft px-4 py-3">
              <Heading slot="title" className="text-base font-semibold text-ink">
                Talente
              </Heading>
              <Button variant="ghost" size="icon" className="size-9" aria-label="Close chat" onPress={() => setOpen(false)}>
                <X aria-hidden />
              </Button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto bg-canvas/50 p-4" aria-live="polite">
              {messages.map((m) => (
                <p
                  key={m.id}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                    m.from === 'me' ? 'ml-auto bg-brand text-white' : 'border border-line bg-white text-ink'
                  }`}
                >
                  {m.text}
                </p>
              ))}
              <div ref={listEnd} />
            </div>
            <form
              className="flex gap-2 border-t border-line-soft p-3"
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
            >
              <label className="sr-only" htmlFor="talente-input">
                Message Talente
              </label>
              <input
                id="talente-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask Talente…"
                autoComplete="off"
                maxLength={1000}
                className="h-11 min-w-0 flex-1 rounded-xl border border-input px-3 text-sm outline-none focus:border-brand focus:ring-3 focus:ring-brand/20"
              />
              <Button type="submit" size="icon" className="size-11 rounded-xl" aria-label="Send" isDisabled={!draft.trim()}>
                <Send aria-hidden />
              </Button>
            </form>
          </Dialog>
        </Modal>
      </ModalOverlay>
    </>
  )
}
