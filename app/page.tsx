'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Inquiries', href: 'mailto:neel@synthexgrowth.com?subject=Inquiry' },
]

function HeaderPattern() {
  return (
    <svg
      className="absolute right-0 top-1/2 -translate-y-1/2 w-[280px] h-[140px] sm:w-[360px] sm:h-[180px] text-white/[0.06] pointer-events-none"
      viewBox="0 0 360 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      aria-hidden
    >
      <path d="M320 90 Q380 50 360 90 Q340 130 280 90 Q320 70 320 90" />
      <path d="M300 90 Q350 60 330 90 Q310 120 260 90 Q295 75 300 90" />
      <path d="M280 90 Q330 70 310 90 Q290 110 240 90 Q270 80 280 90" />
      <path d="M260 90 Q305 75 290 90 Q275 105 220 90 Q250 82 260 90" />
      <path d="M240 90 Q280 82 270 90 Q260 98 200 90 Q230 85 240 90" />
      <ellipse cx="320" cy="90" rx="80" ry="45" />
      <ellipse cx="300" cy="90" rx="60" ry="38" />
      <ellipse cx="280" cy="90" rx="42" ry="32" />
    </svg>
  )
}

function SynthexLogo() {
  return (
    <Link href="/" className="relative z-10 flex items-center gap-2">
      <Image
        src="/images/synthex-logo.png"
        alt="Synthex Growth"
        width={36}
        height={36}
        className="h-9 w-9 object-contain"
      />
      <span className="text-xl font-bold tracking-tight text-white uppercase">
        Synthex Growth
      </span>
    </Link>
  )
}

const problemColumns = [
  {
    title: 'Disconnected tools',
    desc: 'Data, automation, and experimentation live in different worlds. Fragmented systems waste ~30% of SaaS marketing spend.',
  },
  {
    title: 'Reactive marketing',
    desc: 'Growth depends on people instead of systems. When revenue scales, your processes don’t — and scale breaks.',
  },
  {
    title: 'Unclear attribution',
    desc: 'Decision cycles slow by weeks. Without unified systems, you can’t predict pipeline or compound growth.',
  },
]

const whySynthex = [
  {
    title: 'System-first philosophy',
    desc: 'We install growth architecture, not one-off campaigns. Compounding engines, not single plays.',
  },
  {
    title: 'Embedded team',
    desc: 'We operate inside your GTM stack, not around it. Full integration with your data and tools.',
  },
  {
    title: 'System transferability',
    desc: 'We design systems your team can scale long after we’re gone. Knowledge and playbooks stay with you.',
  },
]

const processSteps = [
  {
    step: '1',
    title: 'Audit & Strategy Sprint',
    desc: 'Design a roadmap prioritizing the highest ROI opportunities for your stage and goals.',
  },
  {
    step: '2',
    title: 'Execution & Optimization',
    desc: 'Implement systems that deliver pipeline growth — unified data, automation, and acquisition.',
  },
  {
    step: '3',
    title: 'Systems Retainer',
    desc: 'Continuously optimize and automate to compound performance. Predictable monthly retainers.',
  },
]

const faqItems = [
  {
    id: 'cost',
    q: 'What does it cost?',
    a: 'Senior-level growth at the cost of a junior hire. We offer predictable monthly retainers across three tiers — Precision Activation, Acquisition Velocity, and Growth System — so you get enterprise outcomes without enterprise overhead.',
  },
  {
    id: 'timeline',
    q: 'How long until we see results?',
    a: 'We start with a 30-minute audit to map your highest-impact opportunities. From there, the Audit & Strategy Sprint sets a clear roadmap. Most teams see improved attribution and pipeline visibility within the first 60–90 days as systems go live.',
  },
  {
    id: 'fit',
    q: 'Who is Synthex right for?',
    a: 'We specialize in Seed through Series B SaaS startups with product-market fit. If you’re ready to replace single campaigns with a compounding growth system and scale acquisition and retention with data-driven execution, we’re an ideal partner.',
  },
  {
    id: 'commitment',
    q: 'Do we need to hire more headcount?',
    a: 'No. Our fractional growth partnership is designed to replace a junior operator with a senior system that scales. You get embedded expertise and systems without adding full-time hires.',
  },
  {
    id: 'next',
    q: 'What are the next steps?',
    a: 'Book a 30-minute audit at neel@synthexgrowth.com. We’ll review your current setup, identify the biggest levers, and outline how to design the system that scales your next $10M in ARR.',
  },
]

function useReveal() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const heroReveal = useReveal()
  const problemReveal = useReveal()
  const solutionReveal = useReveal()
  const processReveal = useReveal()
  const ctaReveal = useReveal()

  return (
    <div className="min-h-screen bg-dark-dotted text-white font-sans antialiased" style={{ ['--header-bg' as string]: '#1A1A1A' }}>
      {/* Header: nav left, logo + CTA right */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] backdrop-blur-sm bg-[#1A1A1A]/95">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <nav className="hidden md:flex items-center gap-8 uppercase tracking-wide text-sm font-medium text-white/90 hover:text-white transition-colors">
            {navItems.map((item) =>
              item.href.startsWith('mailto:') ? (
                <a key={item.label} href={item.href}>{item.label}</a>
              ) : (
                <Link key={item.label} href={item.href}>{item.label}</Link>
              )
            )}
          </nav>
          <div className="relative flex items-center gap-6">
            <HeaderPattern />
            <SynthexLogo />
            <button
              type="button"
              className="md:hidden p-3 -m-1 text-white/90 hover:text-white min-h-[48px] min-w-[48px] flex items-center justify-center"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
              </svg>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/[0.08] bg-[#1A1A1A] px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-white/90 hover:text-white py-3 min-h-[48px] flex items-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="mailto:neel@synthexgrowth.com?subject=30-min%20Growth%20Audit%20Request"
              className="text-sm font-semibold text-black bg-white hover:bg-white/90 py-3 min-h-[48px] flex items-center justify-center rounded-lg mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book a 30-min audit
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero: three-line headline + tagline left, Synthex logo right */}
        <section
          ref={heroReveal.ref}
          className={`max-w-[1200px] mx-auto px-4 sm:px-6 py-24 sm:py-32 md:py-40 transition-all duration-700 ${heroReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 md:gap-16">
            <div className="max-w-[800px]">
              <h1 className="text-balance text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-8 uppercase">
                <span className="block">The Growth System</span>
                <span className="block">Engineered for</span>
                <span className="block">Precision</span>
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-[560px] mb-12">
                Design team & product partner to the world’s fastest-growing SaaS companies.
              </p>
              <a
                href="mailto:neel@synthexgrowth.com?subject=30-min%20Growth%20Audit%20Request"
                className="inline-flex items-center justify-center h-12 px-8 rounded-lg font-semibold text-black bg-white hover:bg-white/90 transition-all duration-200 min-h-[48px]"
              >
                Book a 30-min audit
              </a>
            </div>
            <div className="flex-shrink-0 flex items-center justify-center md:justify-end md:pt-0">
              <Image
                src="/images/synthex-logo.png"
                alt="Synthex Growth"
                width={200}
                height={200}
                className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 object-contain opacity-95 mix-blend-lighten"
              />
            </div>
          </div>
        </section>

        {/* Work: two-panel showcase — left: product mockup, right: branding display */}
        <section id="work" className="border-t border-white/[0.08] py-16 sm:py-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch">
              <div className="relative rounded-xl overflow-hidden bg-[#0a0a0a] border border-white/[0.08] aspect-[4/3] min-h-[280px]">
                <div className="absolute inset-2 sm:inset-4 rounded-lg border border-white/[0.06] bg-[#111] overflow-hidden shadow-2xl" style={{ transform: 'perspective(800px) rotateY(-4deg) rotateX(2deg)' }}>
                  <Image
                    src="/images/hero-product-ui.png"
                    alt="Growth system dashboard"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden bg-[#1a1a1a] border border-white/[0.08] aspect-[4/3] min-h-[280px] flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.4)_100%)]" aria-hidden />
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                  <Image
                    src="/images/synthex-logo.png"
                    alt=""
                    width={120}
                    height={120}
                    className="mb-4 opacity-95"
                  />
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">Synthex Growth</span>
                  <span className="text-sm text-white/70 mt-2">Scalable growth, engineered for precision</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust bar / Ideal partners */}
        <section className="border-t border-white/[0.08] py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-2">Ideal partners</h2>
            <p className="text-lg text-white/80 max-w-[640px] mx-auto">
              We partner with <strong className="text-white">Seed – Series B SaaS startups</strong> with product-market fit to scale acquisition and retention with structured systems, automation, and data-driven execution.
            </p>
          </div>
        </section>

        {/* Problem - PAS */}
        <section
          id="problem"
          ref={problemReveal.ref}
          className={`border-t border-white/[0.08] py-20 sm:py-24 transition-all duration-700 ${problemReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-balance text-center mb-4">
              When your growth machine depends on people instead of systems — scale breaks
            </h2>
            <p className="text-white/70 text-center text-base sm:text-lg max-w-[640px] mx-auto mb-16">
              Every SaaS leader hits this wall. Revenue grows, but your systems don’t.
            </p>
            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {problemColumns.map((col, i) => (
                <div
                  key={i}
                  className="p-6 sm:p-8 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-white mb-3">{col.title}</h3>
                  <p className="text-white/70 text-[15px] leading-relaxed">{col.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
              <span className="text-white/50">Before Synthex:</span>
              <span className="text-white/70">Disconnected tools. Reactive marketing. Unclear attribution.</span>
            </div>
            <div className="mt-2 flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
              <span className="text-synthex-accent font-medium">After Synthex:</span>
              <span className="text-white/90">Unified systems. Automated decisions. Predictable growth.</span>
            </div>
          </div>
        </section>

        {/* About / Why Synthex */}
        <section
          id="about"
          ref={solutionReveal.ref}
          className={`border-t border-white/[0.08] py-20 sm:py-24 bg-white/[0.02] transition-all duration-700 ${solutionReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-4">
              Why founders choose Synthex
            </h2>
            <p className="text-white/70 text-center text-base max-w-[560px] mx-auto mb-16">
              We replace single campaigns with compounding growth systems.
            </p>
            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {whySynthex.map((item, i) => (
                <div
                  key={i}
                  className="p-6 sm:p-8 rounded-xl border border-white/[0.08] bg-[#1A1A1A] hover:border-white/20 transition-all duration-200 hover:scale-[1.02]"
                >
                  <span className="inline-block text-synthex-accent font-semibold mb-3">◆</span>
                  <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-white/70 text-[15px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-16 grid sm:grid-cols-2 gap-6 border border-white/[0.08] rounded-xl p-6 sm:p-8 bg-[#1A1A1A]">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Core growth infrastructure</h3>
                <p className="text-white/70 text-sm leading-relaxed">Unified data, automation, and attribution so you can scale without guesswork.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Channel growth engines</h3>
                <p className="text-white/70 text-sm leading-relaxed">Paid, lifecycle, outbound, and content systems that compound over time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Process - 3 steps */}
        <section
          id="process"
          ref={processReveal.ref}
          className={`border-t border-white/[0.08] py-20 sm:py-24 transition-all duration-700 ${processReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-4">
              How it works
            </h2>
            <p className="text-white/70 text-center text-base max-w-[560px] mx-auto mb-16">
              Fractional growth partnership — from audit to compounding systems.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {processSteps.map((item, i) => (
                <div key={i} className="relative">
                  {i < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-white/[0.08]" aria-hidden />
                  )}
                  <div className="relative p-6 sm:p-8 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-synthex-accent/20 text-synthex-accent font-bold text-lg mb-4">
                      {item.step}
                    </span>
                    <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-white/70 text-[15px] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="border-t border-white/[0.08] py-20 sm:py-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12 uppercase tracking-tight">
              Testimonials
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <blockquote className="p-6 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <p className="text-white/85 text-[15px] leading-relaxed mb-4">&ldquo;Synthex replaced our scattered tools with one growth system. Pipeline visibility and attribution improved within 90 days.&rdquo;</p>
                <footer className="text-sm text-white/60">— SaaS Founder, Series A</footer>
              </blockquote>
              <blockquote className="p-6 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <p className="text-white/85 text-[15px] leading-relaxed mb-4">&ldquo;Senior-level execution at a fraction of the cost. They embedded into our GTM stack and we kept the playbooks.&rdquo;</p>
                <footer className="text-sm text-white/60">— Head of Growth, B2B SaaS</footer>
              </blockquote>
              <blockquote className="p-6 rounded-xl border border-white/[0.08] bg-white/[0.02]">
                <p className="text-white/85 text-[15px] leading-relaxed mb-4">&ldquo;The 30-min audit alone was worth it. Clear roadmap and no more guessing where to invest.&rdquo;</p>
                <footer className="text-sm text-white/60">— CMO, Seed Stage</footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="border-t border-white/[0.08] py-16 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Senior-level growth at the cost of a junior hire
            </h2>
            <p className="text-white/70 text-base max-w-[560px] mx-auto mb-8">
              Predictable monthly retainers. Three levels of growth system maturity for teams scaling toward predictable revenue.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center h-12 px-8 rounded-lg font-semibold text-black bg-white hover:bg-white/90 transition-all duration-200 min-h-[48px]"
            >
              Compare packages
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-white/[0.08] py-20 sm:py-24">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12">
              Frequently asked questions
            </h2>
            <Accordion>
              {faqItems.map((item) => (
                <AccordionItem key={item.id} id={item.id}>
                  <AccordionTrigger id={item.id}>{item.q}</AccordionTrigger>
                  <AccordionContent id={item.id}>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Closing CTA */}
        <section
          ref={ctaReveal.ref}
          className={`border-t border-white/[0.08] py-20 sm:py-24 bg-white/[0.02] transition-all duration-700 ${ctaReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="max-w-[720px] mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-balance mb-4">
              Let’s design the system that scales your next $10M in ARR
            </h2>
            <p className="text-white/70 text-base sm:text-lg mb-10">
              Our systems help SaaS founders turn growth from a manual task into a predictable function. Starting with a 30-min audit.
            </p>
            <a
              href="mailto:neel@synthexgrowth.com?subject=30-min%20Growth%20Audit%20Request"
              className="inline-flex items-center justify-center h-12 px-8 rounded-lg font-semibold text-black bg-white hover:bg-white/90 transition-all duration-200 min-h-[48px]"
            >
              Book a 30-min audit
            </a>
            <p className="mt-6 text-sm text-white/50">
              neel@synthexgrowth.com
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">© {new Date().getFullYear()} Synthex Growth. All rights reserved.</p>
          <a href="mailto:neel@synthexgrowth.com" className="text-sm text-synthex-accent hover:underline">
            neel@synthexgrowth.com
          </a>
        </div>
      </footer>
    </div>
  )
}
