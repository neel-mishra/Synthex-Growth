'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

const navItems = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Testimonials', href: '/#testimonials' },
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

const features = [
  { name: 'Growth System Design', precision: true, velocity: true, system: true },
  { name: 'Social Content System', precision: true, velocity: false, system: true },
  { name: 'Integrated GTM Tech Layer', precision: true, velocity: true, system: true },
  { name: 'Landing Page Design', precision: false, velocity: true, system: true },
  { name: 'Lifecycle & Outbound System', precision: true, velocity: false, system: true },
  { name: 'Clay Enrichment', precision: true, velocity: true, system: true },
  { name: 'Paid Acquisition', precision: false, velocity: true, system: true },
  { name: 'Analytics System', precision: false, velocity: true, system: true },
  { name: 'GTM Strategy', precision: false, velocity: false, system: true },
]

function Check() {
  return <span className="text-synthex-accent font-bold">✔</span>
}
function Cross() {
  return <span className="text-white/30">✖</span>
}

export default function PricingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark-dotted text-white font-sans antialiased" style={{ ['--header-bg' as string]: '#1A1A1A' }}>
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
            {navItems.map((item) =>
              item.href.startsWith('mailto:') ? (
                <a key={item.label} href={item.href} className="text-sm font-medium text-white/90 hover:text-white py-3 min-h-[48px] flex items-center">
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-white/90 hover:text-white py-3 min-h-[48px] flex items-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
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
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20">
          <div className="text-center mb-10 sm:mb-14">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
              Compare packages
            </h1>
            <p className="text-white/80 text-base sm:text-lg max-w-[560px] mx-auto px-2">
              Three levels of growth system maturity for teams scaling toward predictable revenue. Replace a junior operator with a senior system that scales without additional headcount.
            </p>
          </div>

          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[640px] border-collapse border border-white/[0.08] rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-white/[0.04]">
                  <th className="text-left p-4 sm:p-5 text-sm font-semibold text-white/90 border-b border-white/[0.08]">
                    Feature
                  </th>
                  <th className="p-4 sm:p-5 text-center text-sm font-semibold text-white border-b border-white/[0.08]">
                    Precision Activation
                  </th>
                  <th className="p-4 sm:p-5 text-center text-sm font-semibold text-white border-b border-white/[0.08] bg-white/[0.04]">
                    Acquisition Velocity
                  </th>
                  <th className="p-4 sm:p-5 text-center text-sm font-semibold text-white border-b border-white/[0.08]">
                    Growth System
                  </th>
                </tr>
              </thead>
              <tbody>
                {features.map((row, i) => (
                  <tr
                    key={row.name}
                    className={i % 2 === 0 ? 'bg-white/[0.02]' : ''}
                  >
                    <td className="p-4 sm:p-5 text-sm text-white/80 border-b border-white/[0.08]">
                      {row.name}
                    </td>
                    <td className="p-4 sm:p-5 text-center border-b border-white/[0.08]">
                      {row.precision ? <Check /> : <Cross />}
                    </td>
                    <td className="p-4 sm:p-5 text-center border-b border-white/[0.08] bg-white/[0.04]">
                      {row.velocity ? <Check /> : <Cross />}
                    </td>
                    <td className="p-4 sm:p-5 text-center border-b border-white/[0.08]">
                      {row.system ? <Check /> : <Cross />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-white/50 text-xs sm:text-sm mt-6 px-4">
            *Compensation benchmarks: base salary of junior growth associate with 1–2 years of experience (Salary.com). Senior-level growth at predictable monthly retainers.
          </p>

          <div className="mt-12 sm:mt-16 text-center">
            <p className="text-white/80 text-base mb-6">
              Not sure which package fits? Start with a 30-minute audit.
            </p>
            <a
              href="mailto:neel@synthexgrowth.com?subject=30-min%20Growth%20Audit%20Request"
              className="inline-flex items-center justify-center h-12 px-8 rounded-lg font-semibold text-black bg-white hover:bg-white/90 transition-all duration-200 min-h-[48px]"
            >
              Book a 30-min audit
            </a>
            <p className="mt-4 text-sm text-white/50">neel@synthexgrowth.com</p>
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
