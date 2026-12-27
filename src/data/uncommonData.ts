export type ServiceCategory =
  | 'All'
  | 'Branding & Design'
  | 'Print & Production'
  | 'Activations & Reach'

export interface CaseStudy {
  id: string
  code: string
  client: string
  segment: 'Corporate' | 'NGO / Development' | 'Ambitious SME'
  category: Exclude<ServiceCategory, 'All'>
  pillars: string[]
  location: string
  headline: string
  theRoom: string
  strategicMove: string
  realWorldExecution: string
  printSpecs: string[]
  outcome: string
  image: string
  isPlaceholder: boolean
}

export interface AudienceFear {
  segment: string
  whatTheyAskFor: string
  whatTheyActuallyFear: string
  uncommonAnswer: string
  entryDeliverable: string
}

export interface ServiceLayer {
  code: string
  layerName: string
  operatingModel: string
  pillars: string[]
  summary: string
  proofPoint: string
  deliverables: string[]
}

export interface RetainerTier {
  name: 'Foundation' | 'Growth' | 'Partner'
  tag: string
  bestFor: string
  scopeSummary: string
  includes: string[]
  featured?: boolean
}

export const BRAND_META = {
  name: 'UNCOMMON',
  positioningLine: 'The partner for organisations that refuse to be underestimated.',
  coreMessage: 'Branding built to compete, not just to launch.',
  brandPromise:
    "We make work strong enough to defend in a boardroom, in front of a donor, or in a market we've never sold into before.",
  tagline: 'Built to compete.',
  region: 'Eswatini & SADC Region',
  placeholderContact: {
    email: 'hello@uncommon.sz',
    phone: '+268 7600 0000',
    whatsappNumber: '26876000000',
    location: 'Mbabane & Matsapha, Eswatini · Serving SADC',
    linkedin: 'https://linkedin.com',
  },
}

export const AUDIENCE_FEARS: AudienceFear[] = [
  {
    segment: 'Corporates',
    whatTheyAskFor: '“We need a brand refresh and updated collateral.”',
    whatTheyActuallyFear:
      'Being quietly outpaced by a competitor who took their image seriously first.',
    uncommonAnswer:
      'We build identity systems and corporate collateral your MD can defend in front of a board—anchored in commercial strategy, not decoration.',
    entryDeliverable: 'Brand Identity Refresh · Company Profile · Boardroom Pitch Deck',
  },
  {
    segment: 'NGOs & Development Orgs',
    whatTheyAskFor: '“We need a programme toolkit or annual impact report.”',
    whatTheyActuallyFear:
      'Looking under-resourced in front of the donor deciding on your next funding round.',
    uncommonAnswer:
      'We deliver international donor-grade reports, toolkits, and campaign print systems at regionally credible rates—never an afterthought.',
    entryDeliverable: 'Donor Impact Reports · Programme Toolkits · Campaign Collateral',
  },
  {
    segment: 'Ambitious SMEs',
    whatTheyAskFor: '“We need a logo and a social media look.”',
    whatTheyActuallyFear:
      'Walking into a tender or investor meeting and being read as smaller than you actually are.',
    uncommonAnswer:
      'We take founder-led businesses past DIY templates into cohesive brand, packaging, and print systems that win larger contracts.',
    entryDeliverable: 'Full Identity System · Packaging & Merch · Social Design System',
  },
]

export const BRAND_PILLARS_GUARDRAILS = [
  {
    label: 'Exacting',
    detail: 'We notice the details competitors let slide, and we do not apologise for holding that bar.',
  },
  {
    label: 'Deliberate',
    detail: 'Nothing we make is decorative. Every choice has a business reason we can defend out loud.',
  },
  {
    label: 'Global-minded',
    detail: 'International craft standards applied with real Eswatini and SADC market fluency.',
  },
  {
    label: 'Unflinching',
    detail: 'We tell you plainly what will not work—early, before it gets expensive to fix.',
  },
]

export const WHAT_WE_ARE_NOT = [
  {
    title: 'Not cheap.',
    body: 'We do not compete for clients shopping on the lowest quote. Discounting an uncommon standard is a contradiction we refuse to make.',
  },
  {
    title: 'Not safe.',
    body: 'We are not the studio that nods along to a weak brief just to avoid friction in the meeting.',
  },
  {
    title: 'Not a vendor.',
    body: 'We do not take orders without a point of view. You hire us for strategic judgement and one point of accountability.',
  },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'lubombo-capital',
    code: 'CS—01',
    client: 'Lubombo Financial Holdings',
    segment: 'Corporate',
    category: 'Branding & Design',
    pillars: ['Branding & Design', 'Print & Production'],
    location: 'Mbabane, Eswatini',
    headline: 'A corporate rebrand engineered for regional institutional tenders.',
    theRoom:
      'Entering cross-border infrastructure financing conversations while still carrying a dated, fragmented visual identity from a decade ago.',
    strategicMove:
      'Replaced a generic swoosh mark with a razor-sharp architectural grid, a board-ready identity rationale manual, and zero-compromise executive print collateral.',
    realWorldExecution:
      'Every touchpoint—from board decks to debossed cotton stationery and edge-painted annual reports—was art-directed in-house and press-checked personally.',
    printSpecs: [
      '350gsm Cotton Uncoated',
      'Blind Deboss + Pantone Vermilion Edge',
      'Smyth-Sewn Hardcover Report',
    ],
    outcome:
      'Equipped leadership to pitch regional institutional partners with international visual credibility from day one.',
    image: './images/case-corporate.jpg',
    isPlaceholder: true,
  },
  {
    id: 'sadc-water-coalition',
    code: 'CS—02',
    client: 'SADC Basin Resilience Programme',
    segment: 'NGO / Development',
    category: 'Print & Production',
    pillars: ['Branding & Design', 'Print & Production'],
    location: 'Eswatini & Regional SADC',
    headline: 'Donor-grade reporting and field toolkits built for multilateral scrutiny.',
    theRoom:
      'A multi-country programme preparing for a critical funding renewal review with European and multilateral donors.',
    strategicMove:
      'Structured dense technical data into an editorial monograph and modular field guide system—proving operational maturity before a single slide was spoken.',
    realWorldExecution:
      'Managed full layout, data visualization, paper sourcing, tab die-cutting, and regional print dispatch under a single Uncommon quality guarantee.',
    printSpecs: [
      '140gsm Matte Art Text / 300gsm Cover',
      'Die-Cut Terracotta Section Tabs',
      'Spiral Field Manuals + Hardcover Edition',
    ],
    outcome:
      'Eliminated the common gap between strong field work and underwhelming donor presentation.',
    image: './images/case-donor.jpg',
    isPlaceholder: true,
  },
  {
    id: 'khoro-botanicals',
    code: 'CS—03',
    client: 'Khoro Botanicals & Roastery',
    segment: 'Ambitious SME',
    category: 'Print & Production',
    pillars: ['Branding & Design', 'Print & Production', 'Promotional Merchandise'],
    location: 'Matsapha → Johannesburg Export',
    headline: 'From local roaster to export-ready shelf authority across SADC retail.',
    theRoom:
      'A founder-led SME ready to pitch South African specialty grocers, held back by inconsistent DIY labels and low-grade packaging.',
    strategicMove:
      'Built a unified packaging architecture pairing matte obsidian rigid boxes with signal-vermilion belly bands and SME-viable minimum print runs.',
    realWorldExecution:
      'Sourced vetted regional packaging and merch suppliers, ran pre-production press proofs, and delivered retail boxes, embossed pouches, and heavyweight canvas totes.',
    printSpecs: [
      'Matte Laminated Rigid Box',
      'Spot Vermilion Belly Band',
      '420gsm Heavyweight Branded Canvas Tote',
    ],
    outcome:
      'Transformed retail perception so buyers judged the product on shelf quality, not company headcount.',
    image: './images/case-packaging.jpg',
    isPlaceholder: true,
  },
  {
    id: 'nexus-fintech-launch',
    code: 'CS—04',
    client: 'Vula Pay Regional Launch',
    segment: 'Corporate',
    category: 'Activations & Reach',
    pillars: ['Promotions & Activations', 'Influencer Marketing', 'Print & Production'],
    location: 'Ezulwini & Manzini, Eswatini',
    headline: 'Strategy-led launch activation connecting executive press with youth adoption.',
    theRoom:
      'A regional payments rollout needing immediate trust with merchants while driving real first-week signups across urban centres.',
    strategicMove:
      'Denied generic gazebo-and-banner noise. Designed modular steel-and-vermilion architectural totems paired with a vetted creator cohort briefed on conversion, not vanity views.',
    realWorldExecution:
      'Coordinated spatial fabrication, print collateral, trained brand ambassadors on-site, and post-campaign creator performance reporting.',
    printSpecs: [
      'Powder-Coated Steel Modular Totems',
      'Anti-Glare Matte Vinyl Graphics',
      'Vetted 14-Creator Regional Roster',
    ],
    outcome:
      'Unified brand authority across physical launch spaces and digital creator channels under one accountable partner.',
    image: './images/case-activation.jpg',
    isPlaceholder: true,
  },
]

export const SERVICE_LAYERS: ServiceLayer[] = [
  {
    code: 'LAYER A',
    layerName: 'Core Studio',
    operatingModel: '100% In-House · Margin & Craft Anchor',
    pillars: ['01. Branding & Design'],
    summary:
      'Strategy first, then visual systems built to survive real commercial pressure. This is where every engagement begins—never outsourced, never templated.',
    proofPoint:
      'Every identity ships with a rationale document a client can present to their own board without us in the room.',
    deliverables: [
      'Brand strategy & positioning architecture',
      'Full visual identity systems & guidelines',
      'Donor-grade impact reports & programme toolkits',
      'Corporate profiles, tender decks & social systems',
    ],
  },
  {
    code: 'LAYER B',
    layerName: 'Delivery Network',
    operatingModel: 'Outsourced Manufacturing · Uncommon-Managed Quality',
    pillars: ['02. Print & Production', '03. Promotional Merchandise'],
    summary:
      'We keep capital out of presses and warehouses so we can match each job to the sharpest specialist partner—while owning every millimetre of the finished output.',
    proofPoint:
      'One point of accountability for quality. You will never hear "that is the printer’s fault" from Uncommon.',
    deliverables: [
      'Commercial offset & digital print management',
      'Custom packaging, rigid boxes, foil & debossing',
      'Large-format signage, exhibition & fleet branding',
      'SME & corporate promotional merchandise runs',
    ],
  },
  {
    code: 'LAYER C',
    layerName: 'Experience & Reach',
    operatingModel: 'Planned & Directed In-House · Vetted Regional Bench',
    pillars: ['04. Promotions', '05. Activations', '06. Influencer Marketing'],
    summary:
      'Getting the brand off the screen and into the room. We plan the campaign, brief our vetted promoters and creators, and report on real outcomes.',
    proofPoint:
      'The same strategic rigour behind your logo shows up in who stands in front of your customers—and how we report on it.',
    deliverables: [
      'Retail & corporate brand activations',
      'Trained promoter & event staffing deployment',
      'Vetted Eswatini & SADC creator campaigns',
      'Campaign measurement & post-activation reporting',
    ],
  },
]

export const RETAINER_TIERS: RetainerTier[] = [
  {
    name: 'Foundation',
    tag: 'Consistent Brand Stewardship',
    bestFor: 'Ambitious SMEs & smaller NGO programmes',
    scopeSummary:
      'Ongoing design discipline so your brand never slips back into ad-hoc templates after launch.',
    includes: [
      'Monthly social media design output',
      'Brand consistency checks across internal decks',
      '2–4 ad-hoc print or digital collateral pieces / month',
      'Direct founder review on every deliverable',
    ],
  },
  {
    name: 'Growth',
    tag: 'Priority Partner Tier',
    bestFor: 'Regional corporates & mid-size development programmes',
    scopeSummary:
      'Full creative, campaign, and print coordination support built around quarterly commercial milestones.',
    includes: [
      'Everything in Foundation tier',
      'Quarterly campaign & donor report design support',
      'Priority studio turnaround & press supervision',
      '1 managed brand activation per quarter',
    ],
    featured: true,
  },
  {
    name: 'Partner',
    tag: 'Embedded Strategic Direction',
    bestFor: 'Anchor corporate accounts & multi-year donor programmes',
    scopeSummary:
      'Dedicated strategic input across brand, print production, creator campaigns, and regional activations.',
    includes: [
      'Everything in Growth tier',
      'Dedicated strategic advisory & quarterly brand audits',
      'End-to-end influencer & creator campaign management',
      'Multiple coordinated activations per year',
    ],
  },
]

export const SALES_PROCESS = [
  {
    step: '01',
    title: 'Discovery Call',
    body: 'We confirm strategic fit, business stakes, and budget reality upfront. We do not skip this step for the sake of speed.',
  },
  {
    step: '02',
    title: 'Scoped Proposal',
    body: 'You receive a tailored scope and commercial rationale—never a generic rate card—built around the room your brand needs to win.',
  },
  {
    step: '03',
    title: 'Project Proof',
    body: 'Strategy through to real-world production. We earn trust on a high-stakes identity, report, print run, or activation first.',
  },
  {
    step: '04',
    title: 'Retainer Stewardship',
    body: 'Once we have proven the work together, we transition into Foundation, Growth, or Partner stewardship to protect your standard.',
  },
]
