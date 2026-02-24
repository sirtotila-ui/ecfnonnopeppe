'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const COOKIE_CONSENT_KEY = 'danonnopeppe-cookie-consent'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(COOKIE_CONSENT_KEY)
      if (!stored) setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  const accept = () => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted')
    } catch {}
    setVisible(false)
  }

  const refuse = () => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, 'refused')
    } catch {}
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] bg-[#2C1E16] text-[#FBF6EF] border-t border-[rgba(251,246,239,0.1)] shadow-[0_-4px 20px rgba(0,0,0,0.2)]"
      role="dialog"
      aria-label="Informativa cookie"
    >
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-sm text-[rgba(251,246,239,0.9)]" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
          Utilizziamo cookie per migliorare la tua esperienza. Continuando la navigazione accetti l&apos;uso dei cookie.{' '}
          <Link href="/privacy" className="text-[#C88C3C] underline hover:no-underline">
            Privacy policy
          </Link>
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={refuse}
            className="px-4 py-2 rounded-lg border border-[rgba(251,246,239,0.3)] text-sm hover:bg-white/5 transition-colors"
          >
            Rifiuta
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 rounded-lg bg-[#C88C3C] text-[#2C1E16] text-sm font-medium hover:bg-[#B87D35] transition-colors"
          >
            Accetta
          </button>
        </div>
      </div>
    </div>
  )
}
