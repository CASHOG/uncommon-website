import { ArrowUpRight, MessageSquare, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface ChatMessage {
  id: string
  sender: 'bot' | 'user'
  text: string
  actionLabel?: string
  actionContext?: string
}

interface StudioChatbotProps {
  onBookAction: (context?: string) => void
  externalOpenSignal?: number
}

const QUICK_PROMPTS = [
  'What makes Uncommon different?',
  'How do pricing & retainers work?',
  'Do you handle printing & merch?',
  'Can you deliver donor-grade NGO reports?',
  'What print file specs do you need?',
  'Do you work outside Eswatini?',
]

function buildReply(rawInput: string): {
  text: string
  actionLabel?: string
  actionContext?: string
} {
  const q = rawInput.toLowerCase()

  if (
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('how much') ||
    q.includes('rate') ||
    q.includes('budget') ||
    q.includes('discount') ||
    q.includes('quote')
  ) {
    return {
      text: 'No generic rate cards and no discounting. Every project starts with a discovery call to align on scope and budget, followed by a tailored proposal. Ongoing clients step into Foundation, Growth, or Partner retainers.',
      actionLabel: 'Book a discovery call',
      actionContext: 'Scoped Project / Retainer Pricing',
    }
  }

  if (q.includes('retainer') || q.includes('foundation') || q.includes('growth') || q.includes('partner')) {
    return {
      text: 'Three retainer tiers:\n• Foundation — monthly design output, brand checks, 2–4 collateral pieces.\n• Growth — Foundation plus quarterly campaigns, priority turnaround, 1 activation/quarter.\n• Partner — dedicated strategic input, creator campaigns, multiple activations/year.',
      actionLabel: 'Scope a retainer',
      actionContext: 'Growth Retainer Inquiry',
    }
  }

  if (
    q.includes('file') ||
    q.includes('spec') ||
    q.includes('bleed') ||
    q.includes('cmyk') ||
    q.includes('dpi') ||
    q.includes('artwork') ||
    q.includes('prep')
  ) {
    return {
      text: 'Print-ready artwork needs CMYK colour, 300 DPI minimum, 3mm bleed, and outlined fonts (PDF/X-1a preferred). Need prep? Our in-house studio builds and pre-presses files before anything goes to press.',
      actionLabel: 'Scope a print project',
      actionContext: 'Print & Production Inquiry',
    }
  }

  if (
    q.includes('print') ||
    q.includes('merch') ||
    q.includes('packaging') ||
    q.includes('signage') ||
    q.includes('minimum') ||
    q.includes('moq') ||
    q.includes('quality')
  ) {
    return {
      text: 'We manage Print & Production and Promotional Merchandise end-to-end via our vetted delivery bench—including SME-viable minimum runs. Uncommon holds 100% quality accountability. Never "that’s the printer’s fault."',
      actionLabel: 'Request print scope',
      actionContext: 'Print & Promotional Merchandise',
    }
  }

  if (
    q.includes('ngo') ||
    q.includes('donor') ||
    q.includes('report') ||
    q.includes('toolkit') ||
    q.includes('development')
  ) {
    return {
      text: 'Yes. We design international donor-grade impact reports, toolkits, and campaign print systems that hold up under multilateral scrutiny—at regionally credible rates.',
      actionLabel: 'Book an NGO call',
      actionContext: 'NGO / Donor Report & Toolkit',
    }
  }

  if (
    q.includes('activation') ||
    q.includes('influencer') ||
    q.includes('creator') ||
    q.includes('promoter') ||
    q.includes('event') ||
    q.includes('launch')
  ) {
    return {
      text: 'We plan promotions, spatial activations, and influencer campaigns in-house, then deploy a vetted regional bench of promoters and creators—backed by clear performance reporting.',
      actionLabel: 'Plan an activation',
      actionContext: 'Promotions, Activations & Creators',
    }
  }

  if (
    q.includes('eswatini') ||
    q.includes('sadc') ||
    q.includes('south africa') ||
    q.includes('location') ||
    q.includes('where') ||
    q.includes('region') ||
    q.includes('outside')
  ) {
    return {
      text: 'Based in Eswatini (Mbabane & Matsapha), serving South Africa and the wider SADC region. Branding and creator campaigns travel cross-border; print and activations run through vetted regional partners.',
      actionLabel: 'Book a regional call',
      actionContext: 'Regional SADC Engagement',
    }
  }

  if (
    q.includes('different') ||
    q.includes('why') ||
    q.includes('uncommon') ||
    q.includes('who') ||
    q.includes('about')
  ) {
    return {
      text: 'Strategy first, boardroom-ready rationale on every identity, and one accountable partner from screen through print and activation. Zero templates, zero bare-minimum work.',
      actionLabel: 'Book a discovery call',
      actionContext: 'Brand Strategy & Identity',
    }
  }

  return {
    text: 'Ask about our capabilities, retainers, print & merch accountability, donor reports, print file specs, or regional SADC work.',
    actionLabel: 'Book a discovery call',
    actionContext: 'General Studio Inquiry',
  }
}

export function StudioChatbot({ onBookAction, externalOpenSignal = 0 }: StudioChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Welcome to UNCOMMON. Direct answers on strategy, print accountability, retainers, and timelines.',
    },
  ])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (externalOpenSignal > 0) {
      setIsOpen(true)
    }
  }, [externalOpenSignal])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isOpen])

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: trimmed }
    const reply = buildReply(trimmed)
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      actionLabel: reply.actionLabel,
      actionContext: reply.actionContext,
    }

    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[390px] bg-white border border-black/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden drawer-reveal"
          role="dialog"
          aria-label="Ask Uncommon Assistant"
        >
          {/* Minimal dark header */}
          <div className="bg-[#161616] text-[#f1f1f1] px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#a4eecf]" />
              <div>
                <p className="font-display text-sm font-medium leading-none">Ask Uncommon</p>
                <p className="text-[11px] text-white/55 mt-1">Eswatini · SADC Client Desk</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white hover:text-[#161616] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close assistant"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="p-4 space-y-3 h-[265px] overflow-y-auto bg-[#f9f9f9]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#161616] text-white rounded-br-sm'
                      : 'bg-white text-[#161616] border border-black/10 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'bot' && msg.actionLabel && (
                  <button
                    onClick={() => {
                      onBookAction(msg.actionContext)
                      setIsOpen(false)
                    }}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#161616] hover:opacity-65 transition-opacity cursor-pointer"
                  >
                    {msg.actionLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Pinned quick questions */}
          <div className="px-4 py-2.5 border-t border-black/10 bg-white">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 text-[11px] px-3 py-1.5 rounded-full bg-[#f1f1f1] hover:bg-[#161616] hover:text-white transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="flex items-center border-t border-black/10 bg-white px-3 py-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pricing, print specs, retainers..."
              className="flex-1 px-2 py-2 text-xs bg-transparent text-[#161616] placeholder:text-black/45 focus:outline-none"
            />
            <button
              type="submit"
              className="w-8 h-8 rounded-full bg-[#161616] hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Minimal Pill Toggle */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 bg-[#161616] hover:bg-black text-[#f1f1f1] px-4 py-3 rounded-full shadow-xl border border-white/15 transition-all cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="w-2 h-2 rounded-full bg-[#a4eecf]" />
        <MessageSquare className="w-3.5 h-3.5" />
        <span className="text-xs font-medium">{isOpen ? 'Close' : 'Ask Uncommon'}</span>
      </button>
    </div>
  )
}
