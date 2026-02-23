import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer id="contatti" className="bg-[#2C1E16] text-[#FBF6EF]">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: 'var(--font-serif), serif' }}>
              Da Nonno Peppe
            </h3>
            <p className="text-sm text-[#C88C3C] uppercase tracking-[0.2em] mb-4">
              Pizzeria dal 1985
            </p>
            <p className="text-sm opacity-90">
              Via dei Mulini 23, Rimini
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Contatti</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#C88C3C]" />
                <span>Via dei Mulini 23, Rimini</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#C88C3C]" />
                <a href="tel:0541785432" className="hover:text-[#C88C3C] transition-colors">0541 785432</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#C88C3C]" />
                <a href="mailto:info@danonnopeppe.it" className="hover:text-[#C88C3C] transition-colors">info@danonnopeppe.it</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Orari</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#C88C3C]" />
                <span>Mar–Dom 18:30–23:30</span>
              </li>
              <li className="text-[#8B7355]">Lunedì chiuso</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Seguici</h4>
            <div className="flex gap-4">
              <a href="#" className="text-[#FBF6EF] hover:text-[#C88C3C] transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-[#FBF6EF] hover:text-[#C88C3C] transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-[#FBF6EF] hover:text-[#C88C3C] transition-colors text-sm flex items-center" aria-label="TripAdvisor">
                TripAdvisor
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[rgba(251,246,239,0.15)] mt-12 pt-8 text-center">
          <p className="text-sm opacity-90">
            © 2026 Da Nonno Peppe — Via dei Mulini 23, Rimini
          </p>
          <p className="text-[11px] mt-2" style={{ color: 'rgba(251,246,239,0.25)', fontFamily: 'var(--font-sans), sans-serif' }}>
            Questo sito è un esempio di{' '}
            <a href="https://ecfmedia.it" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
              ECF Media
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
