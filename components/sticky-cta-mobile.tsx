'use client'

export function StickyCtaMobile() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden bg-[#2C1E16] border-t border-[rgba(251,246,239,0.1)] shadow-[0_-4px 16px rgba(0,0,0,0.15)] safe-area-pb"
      aria-label="Azioni rapide"
    >
      <a
        href="https://wa.me/393664400722"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 text-[#FBF6EF] text-sm font-medium hover:bg-white/5 transition-colors"
      >
        <span className="text-lg" aria-hidden>💬</span>
        WhatsApp
      </a>
      <a
        href="tel:3664400722"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#C88C3C] text-[#2C1E16] text-sm font-bold hover:bg-[#B87D35] transition-colors"
      >
        <span className="text-lg" aria-hidden>📞</span>
        Chiama
      </a>
      <a
        href="#prenota"
        className="flex-1 flex items-center justify-center gap-2 py-3.5 text-[#FBF6EF] text-sm font-medium hover:bg-white/5 transition-colors"
      >
        <span className="text-lg" aria-hidden>📅</span>
        Prenota
      </a>
    </div>
  )
}
