'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#menu', label: 'Menù' },
  { href: '#storia', label: 'La Storia' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#contatti', label: 'Contatti' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#FBF6EF]/95 backdrop-blur supports-[backdrop-filter]:bg-[#FBF6EF]/80 border-b border-[rgba(44,30,22,0.08)]"
      style={{ fontFamily: 'var(--font-sans), sans-serif' }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col">
            <span
              className="text-xl font-bold text-[#2C1E16]"
              style={{ fontFamily: 'var(--font-serif), serif' }}
            >
              Da Nonno Peppe
            </span>
            <span
              className="text-[10px] text-[#C88C3C] uppercase tracking-[0.2em]"
              style={{ fontFamily: 'var(--font-sans), sans-serif' }}
            >
              dal 1985
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-[13px] text-[#5C4A3A] hover:text-[#2C1E16] transition-colors"
              >
                {label}
              </a>
            ))}
            <Button asChild className="bg-[#C88C3C] text-[#FBF6EF] hover:bg-[#B87D35] rounded-lg px-5 py-2.5 h-auto font-medium">
              <a href="#prenota">Prenota</a>
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-[#2C1E16]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-[rgba(44,30,22,0.08)]">
            <div className="flex flex-col gap-4">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="text-[13px] text-[#5C4A3A] hover:text-[#2C1E16]"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </a>
              ))}
              <Button asChild className="bg-[#C88C3C] text-[#FBF6EF] rounded-lg w-full py-2.5">
                <a href="#prenota" onClick={() => setIsOpen(false)}>Prenota</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
