import { ArrowUpRight, Play, Plus } from 'lucide-react'
import { useState } from 'react'
import { CaseStudyModal } from './components/CaseStudyModal'
import { DiscoveryBooking } from './components/DiscoveryBooking'
import { FloatingNav } from './components/FloatingNav'
import { ScrollRevealText } from './components/ScrollRevealText'
import { ShowreelModal } from './components/ShowreelModal'
import { StudioChatbot } from './components/StudioChatbot'
import {
  AUDIENCE_FEARS,
  BRAND_META,
  CASE_STUDIES,
  RETAINER_TIERS,
  SERVICE_LAYERS,
  type CaseStudy,
  type ServiceCategory,
} from './data/uncommonData'

const FILTER_CATEGORIES: ServiceCategory[] = [
  'All',
  'Branding & Design',
  'Print & Production',
  'Activations & Reach',
]

const MARQUEE_ITEMS = [
  'Corporates',
  'NGOs & Donors',
  'Ambitious SMEs',
  'Brand Identity',
  'Donor Reporting',
  'Print Production',
  'Promotional Merch',
  'Brand Activations',
  'Eswatini & SADC',
]

export function App() {
  const [heroOffset, setHeroOffset] = useState({ x: 0, y: 0 })
  const [reelOpen, setReelOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('All')
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null)
  const [openSegment, setOpenSegment] = useState<number | null>(0)
  const [preselectedScope, setPreselectedScope] = useState<string | undefined>(undefined)
  const [chatOpenSignal, setChatOpenSignal] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filteredStudies =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter(
          (item) =>
            item.category === activeFilter ||
            item.pillars.some((p) =>
              p.toLowerCase().includes(activeFilter.split(' ')[0].toLowerCase())
            )
        )

  const jumpToBooking = (scopeContext?: string) => {
    if (scopeContext) {
      setPreselectedScope(scopeContext)
    }
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12
    setHeroOffset({ x, y })
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#161616]">
      <FloatingNav
        onOpenChat={() => setChatOpenSignal((s) => s + 1)}
        onJumpToBooking={() => jumpToBooking()}
      />

      <main className="flex-1">
        {/* 1. FULL-BLEED DARK HERO (Brightscout cadence) */}
        <section
          id="hero"
          onMouseMove={handleHeroMove}
          onMouseLeave={() => setHeroOffset({ x: 0, y: 0 })}
          className="relative h-screen min-h-[640px] max-h-[1000px] bg-[#161616] text-[#f1f1f1] flex items-center justify-center overflow-hidden select-none"
        >
          {/* Ambient depth glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30 transition-transform duration-700 ease-out"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.16) 0%, rgba(22,22,22,0) 62%)',
              transform: `translate3d(${heroOffset.x * -1}px, ${heroOffset.y * -1}px, 0)`,
            }}
          />

          {/* Centered sculptural chrome wordmark */}
          <div
            className="relative z-10 w-full px-4 text-center transition-transform duration-500 ease-out"
            style={{
              transform: `translate3d(${heroOffset.x}px, ${heroOffset.y}px, 0)`,
            }}
          >
            <h1 className="font-display font-bold uppercase tracking-[-0.045em] leading-none text-[clamp(3.6rem,14.5vw,13.5rem)] chrome-wordmark">
              UNCOMMON
            </h1>
          </div>

          {/* Bottom-center Showreel / Studio Overview pill */}
          <div className="absolute bottom-10 inset-x-0 flex justify-center z-20 px-4">
            <button
              onClick={() => setReelOpen(true)}
              className="inline-flex items-center gap-3 bg-[#f1f1f1] hover:bg-white text-[#161616] px-6 py-3.5 rounded-full text-sm font-medium shadow-2xl transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Watch Our Studio Reel</span>
            </button>
          </div>
        </section>

        {/* 2. INTRO POSITIONING & MARQUEE */}
        <section className="py-24 md:py-36 bg-white">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-20">
            <div className="grid lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8">
                <h2 className="font-display text-4xl sm:text-6xl md:text-[68px] font-medium leading-[1.02] tracking-[-0.035em] text-[#161616]">
                  Brand, print, and activations for organisations built to compete.
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-lg md:text-xl text-[#737373] leading-snug">
                  Strategy first, boardroom-ready design, and one accountable partner through physical production.
                </p>
              </div>
            </div>

            {/* Clean monochrome sector/pillar marquee */}
            <div className="border-y border-black/10 py-6 overflow-hidden">
              <div className="animate-marquee-slow items-center">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-12 pr-12">
                    {MARQUEE_ITEMS.map((item) => (
                      <span
                        key={`${dup}-${item}`}
                        className="font-display text-lg md:text-xl font-medium text-black/45 whitespace-nowrap"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. SCROLL-ILLUMINATED STATEMENT #1 */}
        <section className="py-16 md:py-28 bg-white">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10">
            <div className="max-w-5xl space-y-10">
              <ScrollRevealText
                text="UNCOMMON pairs strategy, identity, managed print production, and brand activations so your work holds up in any room."
                className="font-display text-3xl sm:text-5xl md:text-[54px] font-medium leading-[1.08] tracking-[-0.03em]"
              />
              <div>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 bg-[#161616] hover:bg-black text-white px-6 py-3.5 rounded-full text-sm font-medium transition-colors"
                >
                  Explore client work <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. THE WORK — OVERSIZED MARQUEE + STACKED 16:9 CARDS */}
        <section id="work" className="py-20 md:py-28 bg-[#f1f1f1]">
          {/* Oversized section title marquee */}
          <div className="overflow-hidden pb-12 md:pb-16">
            <div className="animate-marquee-slow">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-10 pr-10">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span
                      key={i}
                      className="font-display text-6xl sm:text-8xl md:text-[116px] font-medium tracking-[-0.04em] text-[#161616] whitespace-nowrap flex items-center gap-10"
                    >
                      <span>The work</span>
                      <span className="w-4 h-4 rounded-full bg-[#161616] inline-block" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
            {/* Minimal editorial intro + clean filter pills */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <p className="font-display text-2xl sm:text-4xl font-medium leading-[1.15] max-w-2xl text-[#161616]">
                Every identity ships with board-ready rationale. Every outsourced print run carries our name.
              </p>

              <div className="flex flex-wrap gap-2">
                {FILTER_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      activeFilter === category
                        ? 'bg-[#161616] text-white'
                        : 'bg-white text-[#161616] hover:bg-black/5'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Stacked Large 16:9 Case Study Cards (Brightscout Signature) */}
            <div className="space-y-16 md:space-y-24 pt-4">
              {filteredStudies.map((study) => (
                <article
                  key={study.id}
                  onClick={() => setSelectedStudy(study)}
                  className="group cursor-pointer space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 px-1">
                    <h3 className="font-display text-2xl md:text-3xl font-medium text-[#161616] group-hover:opacity-65 transition-opacity">
                      {study.client}
                    </h3>
                    <p className="text-xs md:text-sm text-black/50">
                      {study.pillars.join(' / ')}
                    </p>
                  </div>

                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#161616]">
                    <img
                      src={study.image}
                      alt={study.client}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                    />
                    {study.isPlaceholder && (
                      <span className="absolute top-4 left-4 bg-[#161616]/75 backdrop-blur-xs text-[#f1f1f1] px-3 py-1 rounded-full text-[11px]">
                        Showcase Placeholder
                      </span>
                    )}
                    <span className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-[#161616] px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 shadow-lg">
                      View case study <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SCROLL-ILLUMINATED STATEMENT #2 + WHO WE SERVE (Interactive Hairline Rows) */}
        <section id="segments" className="py-24 md:py-32 bg-white">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-20">
            <div className="max-w-4xl space-y-8">
              <ScrollRevealText
                text="Stand out across Eswatini and SADC, and give every pitch, tender, and donor review a stronger story."
                className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] tracking-[-0.03em]"
              />
              <button
                onClick={() => jumpToBooking()}
                className="inline-flex items-center gap-2 bg-[#161616] hover:bg-black text-white px-6 py-3.5 rounded-full text-sm font-medium transition-colors cursor-pointer"
              >
                Book a discovery call <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-medium text-black/45">
                Who we partner with — click to inspect what is at stake
              </p>

              <div className="border-t border-black/15">
                {AUDIENCE_FEARS.map((item, idx) => {
                  const isOpen = openSegment === idx
                  return (
                    <div key={item.segment} className="border-b border-black/15">
                      <button
                        onClick={() => setOpenSegment(isOpen ? null : idx)}
                        className="w-full py-7 flex items-center justify-between gap-6 text-left group cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-10">
                          <span className="font-display text-2xl md:text-3xl font-medium text-[#161616] group-hover:opacity-65 transition-opacity">
                            {item.segment}
                          </span>
                          <span className="text-sm md:text-base text-black/55">
                            {item.whatTheyActuallyFear}
                          </span>
                        </div>
                        <span className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center shrink-0 group-hover:bg-[#161616] group-hover:text-white transition-colors">
                          <Plus
                            className={`w-4 h-4 transition-transform duration-300 ${
                              isOpen ? 'rotate-45' : ''
                            }`}
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-8 grid md:grid-cols-12 gap-6 text-sm text-black/75">
                          <div className="md:col-span-6">
                            <p className="text-xs font-medium text-black/40 mb-1.5">
                              How Uncommon responds
                            </p>
                            <p className="text-base leading-relaxed text-[#161616]">
                              {item.uncommonAnswer}
                            </p>
                          </div>
                          <div className="md:col-span-6 md:pl-8">
                            <p className="text-xs font-medium text-black/40 mb-1.5">
                              Typical Entry Point
                            </p>
                            <p className="text-base font-medium text-[#161616]">
                              {item.entryDeliverable}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. CAPABILITIES & RETAINERS (Clean Minimalist Grid) */}
        <section id="capabilities" className="py-24 md:py-32 bg-[#f1f1f1]">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-24">
            {/* 3 Operating Layers */}
            <div className="space-y-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-black/45">Capabilities</p>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.06]">
                  Three layers. One standard.
                </h2>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {SERVICE_LAYERS.map((layer) => (
                  <div
                    key={layer.code}
                    className="bg-white rounded-2xl p-8 flex flex-col justify-between space-y-8"
                  >
                    <div className="space-y-4">
                      <p className="text-xs text-black/45">{layer.operatingModel}</p>
                      <h3 className="font-display text-2xl font-medium">{layer.layerName}</h3>
                      <p className="text-sm text-black/65 leading-relaxed">{layer.summary}</p>
                    </div>

                    <div className="pt-5 border-t border-black/10 space-y-2">
                      {layer.pillars.map((pillar) => (
                        <p key={pillar} className="text-sm font-medium text-[#161616]">
                          {pillar}
                        </p>
                      ))}
                      <p className="text-xs text-black/50 pt-2">{layer.proofPoint}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Retainers */}
            <div id="retainers" className="space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-black/45">Retainer Stewardship</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium">
                    Project proof first. Retainers for continuity.
                  </h2>
                </div>
                <p className="text-xs text-black/50">Scoped proposals only · No generic rate cards</p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {RETAINER_TIERS.map((tier) => (
                  <div
                    key={tier.name}
                    className={`rounded-2xl p-8 flex flex-col justify-between space-y-8 ${
                      tier.featured ? 'bg-[#161616] text-[#f1f1f1]' : 'bg-white text-[#161616]'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className={tier.featured ? 'text-white/55' : 'text-black/45'}>
                          {tier.bestFor}
                        </span>
                        {tier.featured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#a4eecf] text-[#161616] font-medium text-[11px]">
                            Recommended
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-3xl font-medium">{tier.name}</h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          tier.featured ? 'text-white/70' : 'text-black/60'
                        }`}
                      >
                        {tier.scopeSummary}
                      </p>
                      <ul className="space-y-2 pt-3 border-t border-current/10 text-xs">
                        {tier.includes.map((inc) => (
                          <li key={inc} className={tier.featured ? 'text-white/80' : 'text-black/75'}>
                            — {inc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => jumpToBooking(`${tier.name} Retainer`)}
                      className={`w-full py-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        tier.featured
                          ? 'bg-[#f1f1f1] text-[#161616] hover:bg-[#a4eecf]'
                          : 'bg-[#f1f1f1] text-[#161616] hover:bg-[#161616] hover:text-white'
                      }`}
                    >
                      Scope {tier.name}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. BRIGHTSCOUT-STYLE ELECTRIC MINT CTA BANNER */}
        <section className="py-24 md:py-32 bg-[#a4eecf] text-[#161616] selection:bg-[#161616] selection:text-[#a4eecf]">
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 text-center space-y-8">
            <div className="flex items-center justify-center gap-2.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-10 h-10 rounded-full border border-[#161616] flex items-center justify-center font-display text-lg font-medium"
                >
                  !
                </span>
              ))}
            </div>

            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-medium leading-[1.06] max-w-4xl mx-auto">
              Ready to build a brand that holds up in any room? Let’s talk.
            </h2>

            <div>
              <button
                onClick={() => jumpToBooking()}
                className="inline-flex items-center gap-2 bg-[#161616] hover:bg-black text-white px-7 py-4 rounded-full text-sm font-medium transition-transform hover:scale-[1.02] cursor-pointer"
              >
                Let’s talk <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 8. DISCOVERY CALL FORM */}
        <DiscoveryBooking preselectedScope={preselectedScope} />
      </main>

      {/* 9. BRIGHTSCOUT-INSPIRED MINIMAL FOOTER */}
      <footer className="bg-[#e6e6e6] text-[#161616] pt-20 pb-8 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-20">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left: Single-underline subscribe / say hello */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <p className="text-xs font-medium text-black/55">Stay sharp with Studio Notes</p>
                {subscribed ? (
                  <p className="text-sm font-medium">Added to studio notes. Thank you.</p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (newsletterEmail.trim()) setSubscribed(true)
                    }}
                    className="flex items-center gap-3 border-b border-black/25 pb-2 max-w-sm"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Your email"
                      aria-label="Newsletter email"
                      className="flex-1 bg-transparent text-sm placeholder:text-black/45 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-full bg-[#161616] text-white text-xs font-medium hover:bg-black transition-colors cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-black/50">Say hello</p>
                <a
                  href={`mailto:${BRAND_META.placeholderContact.email}`}
                  className="font-display text-xl font-medium link-underline"
                >
                  {BRAND_META.placeholderContact.email}
                </a>
              </div>
            </div>

            {/* Right: 4 crisp columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-black/45 mb-3">Capabilities</p>
                <a href="#capabilities" className="block hover:opacity-60">
                  Branding & Design
                </a>
                <a href="#capabilities" className="block hover:opacity-60">
                  Print & Production
                </a>
                <a href="#capabilities" className="block hover:opacity-60">
                  Promotional Merch
                </a>
                <a href="#capabilities" className="block hover:opacity-60">
                  Activations
                </a>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium text-black/45 mb-3">Segments</p>
                <a href="#segments" className="block hover:opacity-60">
                  Corporates
                </a>
                <a href="#segments" className="block hover:opacity-60">
                  NGOs & Donors
                </a>
                <a href="#segments" className="block hover:opacity-60">
                  Ambitious SMEs
                </a>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium text-black/45 mb-3">Studio</p>
                <a href="#work" className="block hover:opacity-60">
                  Work
                </a>
                <a href="#retainers" className="block hover:opacity-60">
                  Retainers
                </a>
                <a href="#book" className="block hover:opacity-60">
                  Discovery Call
                </a>
                <button
                  onClick={() => setChatOpenSignal((s) => s + 1)}
                  className="block hover:opacity-60 text-left cursor-pointer"
                >
                  Ask Studio Desk
                </button>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium text-black/45 mb-3">Region</p>
                <p className="text-black/75">Mbabane & Matsapha</p>
                <p className="text-black/75">Eswatini</p>
                <p className="text-black/75">South Africa & SADC</p>
              </div>
            </div>
          </div>

          {/* Full-width wordmark across bottom */}
          <div className="pt-4 select-none">
            <p className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.85] text-[clamp(3.2rem,14vw,12.5rem)] text-[#161616]/90 text-center">
              UNCOMMON
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-black/10 text-xs text-black/55">
            <span>© · {new Date().getFullYear()} · UNCOMMON · Built to compete.</span>
            <span>Static-ready build for Spaceship hosting</span>
          </div>
        </div>
      </footer>

      {/* Modals & Floating Client Desk */}
      <ShowreelModal
        open={reelOpen}
        onClose={() => setReelOpen(false)}
        onBookCall={() => jumpToBooking('Studio Reel Inquiry')}
      />

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onInquire={(ctx) => jumpToBooking(ctx)}
      />

      <StudioChatbot
        onBookAction={(ctx) => jumpToBooking(ctx)}
        externalOpenSignal={chatOpenSignal}
      />
    </div>
  )
}

export default App
