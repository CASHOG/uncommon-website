import { useEffect, useRef, useState } from 'react'

interface ScrollRevealTextProps {
  text: string
  className?: string
}

export function ScrollRevealText({ text, className = '' }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const [progress, setProgress] = useState(0)
  const words = text.split(' ')

  useEffect(() => {
    const updateProgress = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // Illuminate from when top enters 85% viewport height to when center passes 40%
      const start = vh * 0.88
      const end = vh * 0.34
      const raw = (start - rect.top) / (start - end)
      const clamped = Math.max(0, Math.min(1, raw))
      setProgress(clamped)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const threshold = index / words.length
        const isLit = progress >= threshold
        return (
          <span
            key={`${word}-${index}`}
            className="transition-colors duration-300"
            style={{
              color: isLit ? '#161616' : '#c6c6c6',
            }}
          >
            {word}
            {index < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </p>
  )
}
