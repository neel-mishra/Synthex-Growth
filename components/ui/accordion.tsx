'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface AccordionContextValue {
  openId: string | null
  setOpenId: (id: string | null) => void
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null)

function useAccordion() {
  const ctx = React.useContext(AccordionContext)
  if (!ctx) throw new Error('AccordionItem must be used within Accordion')
  return ctx
}

export function Accordion({
  children,
  className,
  type = 'single',
}: {
  children: React.ReactNode
  className?: string
  type?: 'single'
}) {
  const [openId, setOpenId] = React.useState<string | null>(null)
  return (
    <AccordionContext.Provider value={{ openId, setOpenId }}>
      <div className={cn('space-y-1', className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

export function AccordionItem({
  id,
  children,
  className,
}: {
  id: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('border border-white/[0.08] rounded-lg overflow-hidden', className)}>
      {children}
    </div>
  )
}

export function AccordionTrigger({
  id,
  children,
  className,
}: {
  id: string
  children: React.ReactNode
  className?: string
}) {
  const { openId, setOpenId } = useAccordion()
  const isOpen = openId === id
  return (
    <button
      type="button"
      onClick={() => setOpenId(isOpen ? null : id)}
      className={cn(
        'w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-white hover:bg-white/[0.03] transition-colors min-h-[48px]',
        className
      )}
      aria-expanded={isOpen}
      aria-controls={`accordion-content-${id}`}
      id={`accordion-trigger-${id}`}
    >
      {children}
      <span className="shrink-0 text-white" aria-hidden>
        {isOpen ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 15l-6-6-6 6" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        )}
      </span>
    </button>
  )
}

export function AccordionContent({
  id,
  children,
  className,
}: {
  id: string
  children: React.ReactNode
  className?: string
}) {
  const { openId } = useAccordion()
  const isOpen = openId === id
  return (
    <div
      id={`accordion-content-${id}`}
      role="region"
      aria-labelledby={`accordion-trigger-${id}`}
      className={cn(
        'grid transition-[grid-template-rows] duration-200 ease-out',
        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      )}
    >
      <div className="overflow-hidden">
        <div className={cn('px-5 pb-4 text-white/80 text-[15px] leading-relaxed', className)}>
          {children}
        </div>
      </div>
    </div>
  )
}
