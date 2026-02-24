'use client'

import React, { useEffect, useRef, useState, type ReactNode } from 'react'

const STAGGER_MS = 100
const REVEAL_CLASS = 'reveal-section'
const REVEAL_VISIBLE_CLASS = 'is-revealed'
const REVEAL_ITEM_CLASS = 'reveal-item'

export function useRevealOnScroll(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, revealed] as const
}

interface RevealSectionProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode
  as?: 'section' | 'div'
}

export function RevealSection({ children, className = '', as: Tag = 'section', ...props }: RevealSectionProps) {
  const [ref, revealed] = useRevealOnScroll()
  return (
    <Tag
      ref={ref as React.RefObject<HTMLElement>}
      className={`${REVEAL_CLASS} ${revealed ? REVEAL_VISIBLE_CLASS : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  )
}

interface RevealStaggerProps {
  children: ReactNode
}

export function RevealStagger({ children }: RevealStaggerProps) {
  const items = React.Children.toArray(children).filter(Boolean)
  return (
    <>
      {items.map((child, i) => (
        <div key={i} className={REVEAL_ITEM_CLASS} style={{ transitionDelay: `${i * STAGGER_MS}ms` }}>
          {child}
        </div>
      ))}
    </>
  )
}
