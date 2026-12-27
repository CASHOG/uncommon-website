import { ArrowUpRight, X } from 'lucide-react'
import { useEffect } from 'react'
import type { CaseStudy } from '../data/uncommonData'

interface CaseStudyModalProps {
  study: CaseStudy | null
  onClose: () => void
  onInquire: (context: string) => void
}

export function CaseStudyModal({ study, onClose, onInquire }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [study, onClose])

  if (!study) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/80 backdrop-blur-xs p-4 md:p-8 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        className="relative w-full max-w-4xl bg-white text-[#161616] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/10">
          <div className="flex items-center gap-3 text-xs text-black/60">
            <span className="font-medium text-[#161616]">{study.client}</span>
            <span>·</span>
            <span>{study.segment}</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{study.location}</span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#f1f1f1] hover:bg-[#161616] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close case study"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="relative aspect-[16/9] bg-[#161616] overflow-hidden">
            <img src={study.image} alt={study.client} className="w-full h-full object-cover" />
            {study.isPlaceholder && (
              <div className="absolute top-4 left-4 bg-[#161616]/80 text-[#f1f1f1] px-3 py-1 rounded-full text-[11px]">
                Concept Showcase
              </div>
            )}
          </div>

          <div className="p-6 md:p-10 space-y-8">
            <div className="space-y-3">
              <p className="text-xs text-black/50">{study.pillars.join(' / ')}</p>
              <h3
                id="case-study-title"
                className="font-display text-2xl md:text-4xl font-medium leading-tight"
              >
                {study.headline}
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6 pt-6 border-t border-black/10">
              <div>
                <p className="text-xs font-medium text-black/45 mb-2">The Room</p>
                <p className="text-sm leading-relaxed text-[#161616]/85">{study.theRoom}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-black/45 mb-2">Strategic Move</p>
                <p className="text-sm leading-relaxed text-[#161616]/85">{study.strategicMove}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-black/45 mb-2">Execution</p>
                <p className="text-sm leading-relaxed text-[#161616]/85">
                  {study.realWorldExecution}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 p-6 rounded-xl bg-[#f1f1f1]">
              <div>
                <p className="text-xs font-medium text-black/50 mb-3">Production Specs</p>
                <ul className="space-y-1.5">
                  {study.printSpecs.map((spec) => (
                    <li key={spec} className="text-sm text-[#161616] flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#161616] shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium text-black/50 mb-3">Outcome</p>
                <p className="text-sm text-[#161616] leading-relaxed">{study.outcome}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-sm text-black/55">Need similar rigour for your next launch?</p>
              <button
                onClick={() => {
                  onInquire(`${study.category} — ${study.client}`)
                  onClose()
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#161616] hover:bg-black text-white px-6 py-3 rounded-full text-sm font-medium transition-colors cursor-pointer"
              >
                Book a discovery call <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
