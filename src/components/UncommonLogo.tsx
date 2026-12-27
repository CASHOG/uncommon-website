interface UncommonLogoProps {
  inverted?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function UncommonLogo({ inverted = false, size = 'md' }: UncommonLogoProps) {
  const textColor = inverted ? 'text-[#F7F6F2]' : 'text-[#0C0C0E]'
  const subColor = inverted ? 'text-[#A0A0A8]' : 'text-[#5A5A62]'
  const markSize = size === 'sm' ? 'h-5 w-5' : size === 'lg' ? 'h-8 w-8' : 'h-6 w-6'
  const textSize =
    size === 'sm' ? 'text-base tracking-[0.14em]' : size === 'lg' ? 'text-2xl tracking-[0.16em]' : 'text-lg tracking-[0.15em]'

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={markSize}
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          stroke={inverted ? '#F7F6F2' : '#0C0C0E'}
          strokeWidth="2"
        />
        <path
          d="M9 8V18.5C9 22.09 11.91 25 15.5 25C19.09 25 22 22.09 22 18.5V8"
          stroke={inverted ? '#F7F6F2' : '#0C0C0E'}
          strokeWidth="2.75"
          strokeLinecap="square"
        />
        <rect x="21" y="7" width="4" height="4" fill="#D9381E" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-bold uppercase ${textSize} ${textColor}`}>
          UNCOMMON
        </span>
        {size !== 'sm' && (
          <span className={`font-mono text-[9px] uppercase tracking-[0.22em] mt-0.5 ${subColor}`}>
            Strategy · Design · Print
          </span>
        )}
      </div>
    </div>
  )
}
