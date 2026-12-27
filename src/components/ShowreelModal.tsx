import { Pause, Play, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CASE_STUDIES } from '../data/uncommonData'

interface ShowreelModalProps {
  open: boolean
  onClose: () => void
  onBookCall: () => void
}

const REEL_SLIDES = [
  {
    statement: 'Built to defend in a boardroom.',
    caption: 'Strategy & Identity · Core Studio',
    image: CASE_STUDIES[0].image,
  },
  {
    statement: 'Donor-grade craft, regionally fluent.',
    caption: 'Reports & Toolkits · SADC Region',
    image: CASE_STUDIES[1].image,
  },
  {
    statement: 'One point of accountability through print.',
    caption: 'Packaging & Merch · Delivery Network',
    image: CASE_STUDIES[2].image,
  },
  {
    statement: 'From screen into the room.',
    caption: 'Activations & Creators · Experience & Reach',
    image: CASE_STUDIES[3].image,
  },
]

export function ShowreelModal({ open, onClose, onBookCall }: ShowreelModalProps) {
  const [playing, setPlaying] = useState(true)
  const [slideIndex, setSlideIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!open) {
      setSlideIndex(0)
      setProgress(0)
      setPlaying(true)
      return
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  useEffect(() => {
    if (!open || !playing) return
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setSlideIndex((s) => (s + 1) % REEL_SLIDES.length)
          return 0
        }
        return prev + 2
      })
    }, 80)
    return () => window.clearInterval(timer)
  }, [open, playing])

  if (!open) return null

  const active = REEL_SLIDES[slideIndex]
  const totalSeconds = Math.round(((slideIndex * 100 + progress) / 400) * 16)

  return (
    <div
      className="fixed inset-0 z-50 bg-[#161616] text-[#f1f1f1] flex flex-col justify-between p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label="Uncommon Studio Reel"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <span className="text-xs tracking-wide text-white/60">UNCOMMON · Studio Overview</span>
        <button
          onClick={onClose}
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-[#161616] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close studio reel"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Visual Stage */}
      <div className="relative max-w-5xl w-full mx-auto aspect-[16/9] rounded-2xl overflow-hidden bg-black/50 border border-white/10 my-auto">
        <img
          src={active.image}
          alt={active.caption}
          className="w-full h-full object-cover opacity-75 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/25 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs text-[#a4eecf] font-medium">{active.caption}</p>
            <h2 className="font-display text-3xl md:text-5xl font-medium leading-tight">
              {active.statement}
            </h2>
          </div>
          <button
            onClick={() => {
              onClose()
              onBookCall()
            }}
            className="self-start md:self-auto px-5 py-2.5 rounded-full bg-[#f1f1f1] text-[#161616] text-xs font-medium hover:bg-[#a4eecf] transition-colors cursor-pointer"
          >
            Book a discovery call
          </button>
        </div>
      </div>

      {/* Bottom Interactive Reel Bar (Brightscout style) */}
      <div className="max-w-xl w-full mx-auto bg-white text-[#161616] rounded-full px-5 py-3 flex items-center gap-4 shadow-2xl">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="w-8 h-8 rounded-full bg-[#161616] text-white flex items-center justify-center shrink-0 cursor-pointer"
          aria-label={playing ? 'Pause reel' : 'Play reel'}
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>

        <div className="flex-1 flex items-center gap-1.5">
          {REEL_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSlideIndex(idx)
                setProgress(0)
              }}
              aria-label={`Jump to slide ${idx + 1}`}
              className="flex-1 h-1.5 bg-black/10 rounded-full overflow-hidden cursor-pointer"
            >
              <div
                className="h-full bg-[#161616] transition-all duration-100"
                style={{
                  width:
                    idx < slideIndex ? '100%' : idx === slideIndex ? `${progress}%` : '0%',
                }}
              />
            </button>
          ))}
        </div>

        <span className="text-xs font-medium tabular-nums text-black/60 shrink-0">
          0:{totalSeconds.toString().padStart(2, '0')} / 0:16
        </span>
      </div>
    </div>
  )
}
