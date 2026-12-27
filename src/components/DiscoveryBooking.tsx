import { ArrowUpRight, Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BRAND_META } from '../data/uncommonData'

interface DiscoveryBookingProps {
  preselectedScope?: string
}

const SEGMENTS = ['Corporate', 'NGO / Donor', 'Ambitious SME'] as const
const SCOPES = [
  'Brand Strategy & Identity',
  'Donor Report / Toolkit',
  'Print & Merchandise',
  'Activations & Creators',
  'Retainer Partnership',
]

export function DiscoveryBooking({ preselectedScope }: DiscoveryBookingProps) {
  const [name, setName] = useState('')
  const [organisation, setOrganisation] = useState('')
  const [email, setEmail] = useState('')
  const [segment, setSegment] = useState<(typeof SEGMENTS)[number]>('Corporate')
  const [scope, setScope] = useState(SCOPES[0])
  const [preferredSlot, setPreferredSlot] = useState('Morning (SAST)')
  const [brief, setBrief] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (preselectedScope) {
      setBrief((prev) =>
        prev.includes(preselectedScope)
          ? prev
          : `Scope: ${preselectedScope}${prev ? `\n${prev}` : ''}`
      )
      if (preselectedScope.toLowerCase().includes('retainer')) {
        setScope('Retainer Partnership')
      } else if (preselectedScope.toLowerCase().includes('print')) {
        setScope('Print & Merchandise')
      } else if (preselectedScope.toLowerCase().includes('ngo') || preselectedScope.toLowerCase().includes('donor')) {
        setScope('Donor Report / Toolkit')
        setSegment('NGO / Donor')
      } else if (preselectedScope.toLowerCase().includes('activation')) {
        setScope('Activations & Creators')
      }
      setSubmitted(false)
    }
  }, [preselectedScope])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const whatsappHref = `https://wa.me/${BRAND_META.placeholderContact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Uncommon — discovery call request.\nOrganisation: ${organisation || '[Org]'}\nSegment: ${segment}\nScope: ${scope}\nWindow: ${preferredSlot}`
  )}`

  return (
    <section id="book" className="py-24 md:py-32 bg-white border-t border-black/10">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: minimal Brightscout-style lead */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-black/45">Book a discovery call</p>
            <h2 className="font-display text-4xl md:text-5xl font-medium leading-[1.05]">
              Tell us the room your brand needs to win.
            </h2>
            <p className="text-base text-black/60 leading-relaxed max-w-md">
              30-minute founder discovery call. We confirm strategic fit and budget reality first, then send a tailored proposal.
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={`mailto:${BRAND_META.placeholderContact.email}`}
                className="link-underline font-medium text-[#161616]"
              >
                {BRAND_META.placeholderContact.email}
              </a>
              <span className="text-black/25">·</span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="link-underline font-medium text-[#161616]"
              >
                WhatsApp Studio
              </a>
            </div>
          </div>

          {/* Right column: crisp minimal form */}
          <div className="lg:col-span-7 bg-[#f1f1f1] rounded-2xl p-6 md:p-10">
            {submitted ? (
              <div className="space-y-6 py-4">
                <div className="inline-flex items-center gap-2 bg-[#161616] text-white px-4 py-1.5 rounded-full text-xs font-medium">
                  <Check className="w-3.5 h-3.5 text-[#a4eecf]" /> Request captured
                </div>
                <h3 className="font-display text-3xl font-medium">
                  We have your brief, {name || 'partner'}.
                </h3>
                <p className="text-sm text-black/65 leading-relaxed">
                  Ready for static Spaceship hosting—wire Formspree, Web3Forms, or your Calendly link in one line to send live.
                </p>
                <div className="bg-white rounded-xl p-5 text-xs space-y-2 text-[#161616]">
                  <div>
                    <span className="text-black/45">Organisation:</span> {organisation || '—'} ({segment})
                  </div>
                  <div>
                    <span className="text-black/45">Focus:</span> {scope}
                  </div>
                  <div>
                    <span className="text-black/45">Window:</span> {preferredSlot}
                  </div>
                  {brief && (
                    <div>
                      <span className="text-black/45">Notes:</span> {brief}
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#161616] hover:bg-black text-white px-6 py-3 rounded-full text-sm font-medium transition-colors"
                  >
                    Send via WhatsApp <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full border border-black/20 text-sm font-medium hover:bg-white transition-colors cursor-pointer"
                  >
                    Edit brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {SEGMENTS.map((seg) => (
                    <button
                      type="button"
                      key={seg}
                      onClick={() => setSegment(seg)}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        segment === seg
                          ? 'bg-[#161616] text-white'
                          : 'bg-white text-[#161616] hover:bg-black/5'
                      }`}
                    >
                      {seg}
                    </button>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name *"
                    aria-label="Your name"
                    className="w-full bg-transparent border-b border-black/20 py-3 text-sm placeholder:text-black/45 focus:border-[#161616] focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="Organisation *"
                    aria-label="Organisation"
                    className="w-full bg-transparent border-b border-black/20 py-3 text-sm placeholder:text-black/45 focus:border-[#161616] focus:outline-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email *"
                    aria-label="Work email"
                    className="w-full bg-transparent border-b border-black/20 py-3 text-sm placeholder:text-black/45 focus:border-[#161616] focus:outline-none"
                  />
                  <select
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value)}
                    aria-label="Preferred Call Window"
                    className="w-full bg-transparent border-b border-black/20 py-3 text-sm focus:border-[#161616] focus:outline-none"
                  >
                    <option>Morning (SAST)</option>
                    <option>Afternoon (SAST)</option>
                    <option>Next Available Slot</option>
                  </select>
                </div>

                <select
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  aria-label="Primary requirement"
                  className="w-full bg-transparent border-b border-black/20 py-3 text-sm focus:border-[#161616] focus:outline-none"
                >
                  {SCOPES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <textarea
                  rows={2}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Share your project, print quantity, or timeline..."
                  aria-label="Project brief"
                  className="w-full bg-transparent border-b border-black/20 py-3 text-sm placeholder:text-black/45 focus:border-[#161616] focus:outline-none resize-none"
                />

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#161616] hover:bg-black text-white px-7 py-3.5 rounded-full text-sm font-medium transition-colors cursor-pointer"
                  >
                    Request discovery call <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
