import { ArrowUpRight, MessageSquare, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'

interface FloatingNavProps {
  onOpenChat: () => void
  onJumpToBooking: () => void
}

interface AccordionItem {
  id: string
  label: string
  links: { title: string; href: string; sub?: string }[]
}

const ACCORDIONS: AccordionItem[] = [
  {
    id: 'capabilities',
    label: 'Capabilities',
    links: [
      { title: 'Branding & Design', href: '#capabilities', sub: 'In-House Core Studio' },
      { title: 'Print & Production', href: '#capabilities', sub: 'Uncommon-Managed' },
      { title: 'Promotional Merchandise', href: '#capabilities', sub: 'SME & Corporate Runs' },
      { title: 'Activations & Creators', href: '#capabilities', sub: 'Eswatini & SADC' },
    ],
  },
  {
    id: 'segments',
    label: 'Who We Serve',
    links: [
      { title: 'Corporates', href: '#segments', sub: 'Boardroom-ready rebrands' },
      { title: 'NGOs & Donors', href: '#segments', sub: 'Multilateral-grade reports' },
      { title: 'Ambitious SMEs', href: '#segments', sub: 'Tender & scale-up systems' },
    ],
  },
  {
    id: 'retainers',
    label: 'Retainers',
    links: [
      { title: 'Foundation', href: '#retainers', sub: 'Ongoing brand stewardship' },
      { title: 'Growth', href: '#retainers', sub: 'Campaigns & activations' },
      { title: 'Partner', href: '#retainers', sub: 'Embedded strategic direction' },
    ],
  },
]

export function FloatingNav({ onOpenChat, onJumpToBooking }: FloatingNavProps) {
  const [overHero, setOverHero] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('hero')
      if (!hero) return
      const rect = hero.getBoundingClientRect()
      setOverHero(rect.bottom > 80)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Context-aware inversion matching Brightscout:
  // Over dark Hero -> light pill & light-ring menu button; over light sections -> dark pill & dark menu button.
  const drawerDark = !overHero

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 h-24 md:h-[108px] flex items-center justify-between">
        {/* Left: Minimal circular geometric U monogram */}
        <a
          href="#hero"
          aria-label="UNCOMMON Home"
          className="pointer-events-auto inline-flex items-center gap-3 group"
        >
          <span
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 border ${
              overHero
                ? 'bg-[#f1f1f1] text-[#161616] border-[#f1f1f1]'
                : 'bg-[#161616] text-[#f1f1f1] border-[#161616]'
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
              <path
                d="M7 5.5V13C7 15.76 9.24 18 12 18C14.76 18 17 15.76 17 13V5.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="square"
              />
            </svg>
          </span>
          <span
            className={`hidden sm:inline font-display text-sm font-semibold tracking-tight transition-colors duration-300 ${
              overHero ? 'text-[#f1f1f1]' : 'text-[#161616]'
            }`}
          >
            UNCOMMON
          </span>
        </a>

        {/* Right: Pill CTA + Circular 2-line Menu Button */}
        <div className="pointer-events-auto relative flex items-center gap-3">
          <button
            onClick={onJumpToBooking}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
              overHero
                ? 'bg-[#f1f1f1] text-[#161616] hover:bg-white'
                : 'bg-[#161616] text-[#f1f1f1] hover:bg-black'
            }`}
          >
            Get in touch
          </button>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer ${
              overHero
                ? 'bg-[#161616]/90 text-[#f1f1f1] border-[#f1f1f1]/60 hover:border-white'
                : 'bg-[#f1f1f1]/95 text-[#161616] border-[#161616]/25 hover:border-[#161616]'
            }`}
          >
            <span className="flex flex-col gap-[5px] w-4 items-center justify-center">
              <span
                className={`block w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? 'translate-y-[3.25px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? '-translate-y-[3.25px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>

          {/* Floating Corner Navigation Drawer */}
          {menuOpen && (
            <div
              className={`drawer-reveal absolute top-14 right-0 w-[calc(100vw-2.5rem)] sm:w-[360px] rounded-xl p-6 shadow-2xl border transition-colors ${
                drawerDark
                  ? 'bg-[#161616] text-[#f1f1f1] border-white/10'
                  : 'bg-white text-[#161616] border-black/10'
              }`}
              role="dialog"
              aria-label="Site Navigation"
            >
              <nav className="space-y-1">
                <a
                  href="#work"
                  onMouseEnter={() => setHoveredItem('work')}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-2.5 font-display text-2xl font-medium transition-opacity ${
                    hoveredItem && hoveredItem !== 'work' ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <span>Work</span>
                  <ArrowUpRight className="w-4 h-4 opacity-60" />
                </a>

                {ACCORDIONS.map((acc) => {
                  const isOpen = openAccordion === acc.id
                  const isDimmed =
                    (hoveredItem && hoveredItem !== acc.id) ||
                    (openAccordion && openAccordion !== acc.id && !hoveredItem)

                  return (
                    <div
                      key={acc.id}
                      onMouseEnter={() => setHoveredItem(acc.id)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={`border-t transition-opacity ${
                        drawerDark ? 'border-white/10' : 'border-black/10'
                      } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
                    >
                      <button
                        onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                        className="w-full flex items-center justify-between py-3 font-display text-2xl font-medium text-left cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span>{acc.label}</span>
                        <Plus
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="pb-3 space-y-2 pl-1">
                          {acc.links.map((link) => (
                            <a
                              key={link.title}
                              href={link.href}
                              onClick={() => setMenuOpen(false)}
                              className="flex items-baseline justify-between gap-3 py-1 text-sm hover:opacity-70 transition-opacity"
                            >
                              <span className="font-medium">{link.title}</span>
                              {link.sub && (
                                <span
                                  className={`text-xs ${
                                    drawerDark ? 'text-white/50' : 'text-black/45'
                                  }`}
                                >
                                  {link.sub}
                                </span>
                              )}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}

                <div
                  className={`pt-4 mt-2 border-t flex items-center justify-between gap-3 ${
                    drawerDark ? 'border-white/10' : 'border-black/10'
                  }`}
                >
                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      onOpenChat()
                    }}
                    className={`inline-flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-full border transition-colors cursor-pointer ${
                      drawerDark
                        ? 'border-white/20 hover:bg-white hover:text-[#161616]'
                        : 'border-black/15 hover:bg-[#161616] hover:text-white'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Ask Uncommon
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      onJumpToBooking()
                    }}
                    className={`text-xs font-medium px-4 py-2 rounded-full transition-colors cursor-pointer ${
                      drawerDark
                        ? 'bg-[#a4eecf] text-[#161616] hover:bg-white'
                        : 'bg-[#161616] text-white hover:bg-black'
                    }`}
                  >
                    Book a call
                  </button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
