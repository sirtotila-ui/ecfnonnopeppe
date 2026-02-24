'use client'

import { useState } from 'react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { RevealSection, RevealStagger } from '@/components/reveal-section'
import { CookieBanner } from '@/components/cookie-banner'
import { WhatsAppFab } from '@/components/whatsapp-fab'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const GALLERY_IMAGES = [
  { src: '/nonno-peppe.png', alt: 'Nonno Peppe al forno' },
  { src: '/forno-legna.png', alt: 'Forno a legna' },
  { src: '/pizza-margherita.png', alt: 'Pizza Margherita' },
  { src: '/pizza-marinara.png', alt: 'Pizza Marinara' },
  { src: '/pizza-napoli.png', alt: 'Pizza Napoli' },
  { src: '/pizza-diavola.png', alt: 'Pizza Diavola' },
]

const PIZZE_CLASSICHE = [
  { nome: 'Margherita', prezzo: '€7', desc: 'San Marzano DOP, fiordilatte, basilico fresco, olio EVO', image: '/pizza-margherita.png' },
  { nome: 'Marinara', prezzo: '€6', desc: 'Pomodoro San Marzano, aglio, origano, olio extravergine', image: '/pizza-marinara.png' },
  { nome: 'Napoli', prezzo: '€8', desc: 'San Marzano, fiordilatte, acciughe di Cetara, capperi, origano', image: '/pizza-napoli.png' },
  { nome: 'Diavola', prezzo: '€9', desc: 'San Marzano, fiordilatte, salame piccante calabrese', image: '/pizza-diavola.png' },
  { nome: 'Quattro Formaggi', prezzo: '€10', desc: 'Fiordilatte, gorgonzola DOP, parmigiano 24 mesi, fontina', image: '/pizza-quattro-formaggi.png' },
  { nome: 'Capricciosa', prezzo: '€10', desc: 'San Marzano, fiordilatte, prosciutto cotto, funghi, olive, carciofi', image: '/pizza-capricciosa.png' },
]

const PIZZE_SPECIALI = [
  { nome: 'La Nonno Peppe', prezzo: '€13', desc: 'Crema di zucca, salsiccia romagnola, provola affumicata, noci', tag: 'La Nostra Firma' },
  { nome: 'Romagnola DOC', prezzo: '€12', desc: 'Squacquerone DOP, rucola, prosciutto crudo di Parma 18 mesi' },
  { nome: 'Ortolana del Mercato', prezzo: '€11', desc: 'Verdure di stagione grigliate, fiordilatte, pesto di basilico', tag: 'Vegetariana' },
  { nome: 'Tartufata', prezzo: '€15', desc: 'Fiordilatte, funghi porcini, tartufo nero, crema di parmigiano', tag: 'Premium' },
]

const FAQ_ITEMS = [
  { q: 'Dove vi trovate?', a: 'Via dei Mulini 23, nel centro storico di Rimini. A 5 minuti dalla spiaggia.' },
  { q: 'Bisogna prenotare?', a: 'Consigliato, soprattutto il venerdì e sabato sera. Prenotate per telefono o WhatsApp.' },
  { q: 'Fate asporto?', a: 'Sì! Chiamate o scrivete su WhatsApp, la pizza è pronta in 20 minuti.' },
  { q: 'Avete opzioni per celiaci?', a: 'Al momento non abbiamo una linea senza glutine, ma ci stiamo lavorando.' },
  { q: 'Il menù cambia?', a: 'Le classiche ci sono sempre. Le speciali cambiano con le stagioni e l\'ispirazione del pizzaiolo.' },
]

export default function HomePage() {
  const [menuTab, setMenuTab] = useState<'classiche' | 'speciali'>('classiche')
  const [galleryOpen, setGalleryOpen] = useState<number | null>(null)

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* HERO */}
      <RevealSection className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-24 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/hero-bg.png)' }}
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(44,30,22,0.92) 0%, rgba(44,30,22,0.78) 45%, rgba(44,30,22,0.72) 100%)',
          }}
          aria-hidden
        />
        <div className="hero-mesh" aria-hidden="true">
          <div className="hero-blob hero-blob-1" />
          <div className="hero-blob hero-blob-2" />
          <div className="hero-blob hero-blob-3 hero-blob--desktop" />
          <div className="hero-blob hero-blob-4 hero-blob--desktop" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <RevealStagger>
            <div>
              <p
                className="text-[11px] text-[#C88C3C] uppercase tracking-[0.25em] mb-4"
                style={{ fontFamily: 'var(--font-sans), sans-serif' }}
              >
                PIZZERIA ARTIGIANALE · RIMINI
              </p>
              <h1
                className="text-[clamp(36px,6vw,64px)] font-bold text-[#FBF6EF] leading-tight mb-6"
                style={{ fontFamily: 'var(--font-serif), serif' }}
              >
                <span className="hero-word" style={{ animationDelay: '300ms' }}>La</span>{' '}
                <span className="hero-word" style={{ animationDelay: '380ms' }}>Pizza</span>
                <br />
                <span className="hero-word text-[#C88C3C] italic" style={{ animationDelay: '460ms' }}>Come</span>{' '}
                <span className="hero-word text-[#C88C3C] italic" style={{ animationDelay: '540ms' }}>Una</span>{' '}
                <span className="hero-word text-[#C88C3C] italic" style={{ animationDelay: '620ms' }}>Volta.</span>
              </h1>
              <div className="hero-subtitle-block">
                <p
                  className="text-[17px] text-[rgba(251,246,239,0.5)] max-w-[520px] mx-auto leading-[1.8] mb-10"
                  style={{ fontFamily: 'var(--font-sans), sans-serif' }}
                >
                  Forno a legna, impasto a lunga lievitazione, ingredienti del territorio. Dal 1985, la tradizione di famiglia nel cuore di Rimini.
                </p>
                <div className="flex flex-wrap justify-center gap-4 mb-14">
                  <a
                    href="#prenota"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-[10px] bg-[#C88C3C] text-[#2C1E16] font-bold text-sm hover:bg-[#B87D35] transition-colors"
                  >
                    Prenota il Tavolo
                  </a>
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-[10px] border border-[rgba(251,246,239,0.15)] text-[#FBF6EF] text-sm hover:bg-white/5 transition-colors"
                  >
                    Guarda il Menù
                  </a>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-10 md:gap-16 text-[#FBF6EF]">
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-[#C88C3C]" style={{ fontFamily: 'var(--font-serif), serif' }}>38</span>
                <span className="text-sm opacity-80">Anni di Storia</span>
              </div>
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-[#C88C3C]" style={{ fontFamily: 'var(--font-serif), serif' }}>4.8</span>
                <span className="text-sm opacity-80">Google</span>
              </div>
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-[#C88C3C]" style={{ fontFamily: 'var(--font-serif), serif' }}>72h</span>
                <span className="text-sm opacity-80">Lievitazione</span>
              </div>
            </div>
            <div className="mt-12 w-full h-[300px] rounded-2xl overflow-hidden relative">
              <img
                src="/nonno-peppe.png"
                alt="Nonno Peppe al forno"
                className="w-full h-full object-cover"
              />
            </div>
          </RevealStagger>
        </div>
      </RevealSection>

      {/* LA STORIA */}
      <RevealSection id="storia" className="py-20 md:py-28 bg-gradient-to-b from-[#FBF6EF] to-[#F7F1E8]">
        <div className="container mx-auto px-4">
          <RevealStagger>
            <div>
              <p
                className="text-[11px] text-[#C88C3C] uppercase tracking-[0.25em] mb-3"
                style={{ fontFamily: 'var(--font-sans), sans-serif' }}
              >
                LA NOSTRA STORIA
              </p>
              <h2
                className="text-3xl md:text-[38px] font-bold mb-10"
                style={{ fontFamily: 'var(--font-serif), serif' }}
              >
                Tre Generazioni di <span className="text-[#C88C3C] italic">Passione</span>
              </h2>
            </div>
            <div className="max-w-3xl">
              <p className="text-[#5C4A3A] leading-relaxed" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
                Tutto è iniziato nel 1985, quando Nonno Peppe aprì il forno in Via dei Mulini con un sogno: fare la pizza come si faceva una volta. Impasto lievitato 72 ore, pomodoro San Marzano, mozzarella di bufala campana. Niente scorciatoie. Oggi, dopo tre generazioni, quella promessa è ancora qui. Ogni sera accendiamo il forno a legna, stendiamo l&apos;impasto a mano, e serviamo la stessa pizza che faceva il nonno. Solo con ingredienti migliori e la stessa passione.
              </p>
            </div>
          </RevealStagger>
        </div>
      </RevealSection>

      {/* MENÙ */}
      <RevealSection id="menu" className="py-20 md:py-28 bg-gradient-to-br from-[#F5EDE0] via-[#F8F1E6] to-[#FBF6EF]">
        <div className="container mx-auto px-4">
          <p
            className="text-[11px] text-[#C88C3C] uppercase tracking-[0.25em] mb-3"
            style={{ fontFamily: 'var(--font-sans), sans-serif' }}
          >
            IL MENÙ
          </p>
          <h2
            className="text-3xl md:text-[38px] font-bold mb-10"
            style={{ fontFamily: 'var(--font-serif), serif' }}
          >
            Le Nostre <span className="text-[#C88C3C] italic">Pizze</span>
          </h2>
          <div className="flex gap-2 mb-12">
            <button
              onClick={() => setMenuTab('classiche')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${menuTab === 'classiche' ? 'bg-[#2C1E16] text-[#FBF6EF]' : 'bg-transparent border border-[#2C1E16] text-[#2C1E16] hover:bg-[#2C1E16]/5'}`}
            >
              Classiche
            </button>
            <button
              onClick={() => setMenuTab('speciali')}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${menuTab === 'speciali' ? 'bg-[#2C1E16] text-[#FBF6EF]' : 'bg-transparent border border-[#2C1E16] text-[#2C1E16] hover:bg-[#2C1E16]/5'}`}
            >
              Speciali della Casa
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RevealStagger>
                {(menuTab === 'classiche' ? PIZZE_CLASSICHE : PIZZE_SPECIALI).map((p) => (
                  <div
                    key={p.nome}
                    className="hover-card bg-[#FBF6EF] rounded-xl p-6 shadow-sm"
                  >
                    <div className="h-[180px] rounded-lg overflow-hidden bg-[#E8DFD2] flex items-center justify-center mb-4">
                      {'image' in p && p.image ? (
                        <img src={p.image} alt={p.nome} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[#8B7355] text-sm">[Foto pizza]</span>
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {('tag' in p && p.tag) && (
                          <span className="text-[10px] uppercase tracking-wider text-[#C88C3C] font-medium block mb-1">
                            {(p as { tag?: string }).tag}
                          </span>
                        )}
                        <h3 className="text-lg font-bold text-[#2C1E16]" style={{ fontFamily: 'var(--font-serif), serif' }}>
                          {p.nome}
                        </h3>
                      </div>
                      <span className="text-lg font-bold text-[#C88C3C] shrink-0" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
                        {p.prezzo}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#8B7355] mt-2" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
                      {p.desc}
                    </p>
              </div>
            ))}
            </RevealStagger>
          </div>
        </div>
      </RevealSection>

      {/* SPECIALITÀ / PERCHÉ */}
      <RevealSection className="py-20 md:py-28 bg-gradient-to-t from-[#2C1E16] to-[#3d2e24] text-[#FBF6EF]">
        <div className="container mx-auto px-4">
          <RevealStagger>
            <h2
              className="text-3xl md:text-4xl font-bold text-center mb-14"
              style={{ fontFamily: 'var(--font-serif), serif' }}
            >
              Perché Da Nonno Peppe
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <RevealStagger>
                {[
                  { icon: '🔥', title: 'Forno a Legna', text: 'Cotto a 450°C nel forno a legna alimentato con legno di quercia' },
                  { icon: '⏱️', title: 'Lievitazione 72h', text: "L'impasto riposa 72 ore per una pizza leggera e digeribile" },
                  { icon: '🌾', title: 'Ingredienti DOP', text: 'San Marzano, bufala campana, parmigiano 24 mesi, olio del frantoio' },
                  { icon: '👐', title: 'Fatto a Mano', text: 'Ogni pizza è stesa a mano, mai con il mattarello, come tradizione comanda' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="hover-card rounded-xl p-6 border border-[rgba(251,246,239,0.08)] bg-[rgba(251,246,239,0.04)]"
                  >
                    <span className="text-2xl mb-3 block">{item.icon}</span>
                    <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-serif), serif' }}>{item.title}</h3>
                    <p className="text-sm text-[rgba(251,246,239,0.8)] leading-relaxed" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>{item.text}</p>
                  </div>
                ))}
              </RevealStagger>
            </div>
          </RevealStagger>
        </div>
      </RevealSection>

      {/* RECENSIONI */}
      <RevealSection id="recensioni" className="py-20 md:py-28 bg-gradient-to-b from-[#FBF6EF] via-[#F7F0E7] to-[#FBF6EF]">
        <div className="container mx-auto px-4">
          <RevealStagger>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#2C1E16] text-center mb-14"
              style={{ fontFamily: 'var(--font-serif), serif' }}
            >
              Cosa Dicono i Nostri Clienti
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <RevealStagger>
                {[
                  { stars: 5, text: 'La pizza più buona che abbia mai mangiato a Rimini. L\'impasto è leggero come una nuvola e gli ingredienti sono eccezionali. Si sente la differenza.', author: 'Marco T.', source: 'Google' },
                  { stars: 5, text: 'Ambiente familiare, pizza pazzesca. La Nonno Peppe con la crema di zucca è da provare assolutamente. Ci torniamo ogni settimana.', author: 'Giulia R.', source: 'TripAdvisor' },
                  { stars: 5, text: 'Finalmente una pizzeria dove si mangia come una volta. Niente fronzoli, solo pizza fatta bene con ingredienti veri. Bravi.', author: 'Alessandro M.', source: 'Google' },
                ].map((r, i) => (
                  <div key={i} className="hover-card bg-[#F5EDE0] rounded-xl p-7">
                    <p className="text-[#C88C3C] text-sm mb-2">★★★★★</p>
                    <p className="text-[#5C4A3A] leading-relaxed mb-4" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>&ldquo;{r.text}&rdquo;</p>
                    <p className="text-sm text-[#8B7355]">{r.author}, {r.source}</p>
                  </div>
                ))}
              </RevealStagger>
            </div>
          </RevealStagger>
        </div>
      </RevealSection>

      {/* F03 GALLERY */}
      <RevealSection id="gallery" className="py-20 md:py-28 bg-gradient-to-b from-[#F3EBE0] to-[#FBF6EF]">
        <div className="container mx-auto px-4">
          <RevealStagger>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#2C1E16] text-center mb-4"
              style={{ fontFamily: 'var(--font-serif), serif' }}
            >
              La Nostra <span className="text-[#C88C3C] italic">Casa</span>
            </h2>
            <p className="text-[#5C4A3A] text-center mb-12 max-w-xl mx-auto" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
              Il forno, le pizze e la tradizione in foto.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {GALLERY_IMAGES.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setGalleryOpen(i)}
                  className="aspect-square rounded-xl overflow-hidden bg-[#E8DFD2] focus:outline-none focus:ring-2 focus:ring-[#C88C3C] focus:ring-offset-2 hover:opacity-95 transition-opacity"
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </RevealStagger>
        </div>
      </RevealSection>

      {/* ORDINA / ASPORTO */}
      <RevealSection id="ordina" className="py-20 md:py-28 bg-gradient-to-bl from-[#F0E8DD] via-[#F5EDE0] to-[#FBF6EF]">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="w-full max-w-[600px] bg-[#2C1E16] rounded-2xl p-10 md:p-12 text-center text-[#FBF6EF]">
            <span className="text-[11px] text-[#C88C3C] uppercase tracking-[0.2em] font-medium">ASPORTO</span>
            <h2
              className="text-2xl md:text-3xl font-bold mt-2 mb-4"
              style={{ fontFamily: 'var(--font-serif), serif' }}
            >
              Portati Nonno Peppe a Casa
            </h2>
            <p className="text-[rgba(251,246,239,0.85)] mb-6" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
              Chiama o scrivi su WhatsApp per ordinare. Pronto in 20 minuti.
            </p>
            <ul className="text-sm text-left space-y-2 mb-8 text-[rgba(251,246,239,0.9)]" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
              <li>· Ordina per telefono o WhatsApp</li>
              <li>· Pronto in 20 minuti</li>
              <li>· Ritiro al locale</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/393664400722"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center px-6 py-3 rounded-lg bg-[#C88C3C] text-[#2C1E16] font-bold text-sm hover:bg-[#B87D35] transition-colors"
              >
                Ordina su WhatsApp
              </a>
              <a
                href="tel:3664400722"
                className="inline-flex justify-center px-6 py-3 rounded-lg border border-[#C88C3C] text-[#FBF6EF] text-sm hover:bg-[#C88C3C]/10 transition-colors"
              >
                Chiama 366 440 0722
              </a>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* F02 MAPPA */}
      <RevealSection id="mappa" className="py-20 md:py-28 bg-[#FBF6EF]">
        <div className="container mx-auto px-4">
          <RevealStagger>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#2C1E16] text-center mb-4"
              style={{ fontFamily: 'var(--font-serif), serif' }}
            >
              Dove <span className="text-[#C88C3C] italic">Siamo</span>
            </h2>
            <p className="text-[#5C4A3A] text-center mb-8" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
              Via dei Mulini 23, Rimini — a 5 minuti dalla spiaggia
            </p>
            <div className="rounded-2xl overflow-hidden border border-[rgba(44,30,22,0.08)] shadow-lg aspect-[16/10] max-h-[400px]">
              <iframe
                title="Mappa Da Nonno Peppe - Via dei Mulini 23, Rimini"
                src="https://www.openstreetmap.org/export/embed.html?bbox=12.563%2C44.058%2C12.578%2C44.068&layer=mapnik&marker=44.063%2C12.570"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-center mt-4">
              <a
                href="https://www.google.com/maps/search/Via+dei+Mulini+23+Rimini"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C88C3C] font-medium hover:underline text-sm"
              >
                Apri in Google Maps →
              </a>
            </p>
          </RevealStagger>
        </div>
      </RevealSection>

      {/* PRENOTA (anchor per CTA) */}
      <RevealSection id="prenota" className="py-16 bg-gradient-to-b from-[#F5EDE0] to-[#FBF6EF]">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[#5C4A3A] mb-4" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
            Prenota un tavolo: <a href="tel:3664400722" className="text-[#C88C3C] font-medium hover:underline">366 440 0722</a> · <a href="mailto:info@ecfmedia.it" className="text-[#C88C3C] font-medium hover:underline">info@ecfmedia.it</a>
          </p>
          <p className="text-sm text-[#8B7355]">Mar–Dom 18:30–23:30 · Lunedì chiuso</p>
        </div>
      </RevealSection>

      {/* E06 LOGHI PARTNER */}
      <RevealSection className="py-16 md:py-20 bg-[#F5EDE0]">
        <div className="container mx-auto px-4">
          <p
            className="text-[11px] text-[#C88C3C] uppercase tracking-[0.25em] text-center mb-6"
            style={{ fontFamily: 'var(--font-sans), sans-serif' }}
          >
            I NOSTRI PARTNER
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-80">
            {['San Marzano DOP', 'Bufala Campana', 'Parmigiano 24 mesi', 'Olio EVO'].map((label) => (
              <div
                key={label}
                className="px-6 py-3 rounded-xl bg-[#FBF6EF] border border-[rgba(44,30,22,0.08)] text-[#5C4A3A] text-sm font-medium"
                style={{ fontFamily: 'var(--font-sans), sans-serif' }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* FAQ */}
      <RevealSection className="py-20 md:py-28 bg-gradient-to-b from-[#FBF6EF] to-[#F3EBE0]">
        <div className="container mx-auto px-4 max-w-2xl">
          <RevealStagger>
            <h2
              className="text-3xl font-bold text-[#2C1E16] mb-10"
              style={{ fontFamily: 'var(--font-serif), serif' }}
            >
              Domande frequenti
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-[rgba(44,30,22,0.08)]">
                  <AccordionTrigger className="text-left text-[#2C1E16] font-medium py-4 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#5C4A3A] pb-4" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </RevealStagger>
        </div>
      </RevealSection>

      <Footer />

      {/* F03 Gallery lightbox */}
      {galleryOpen !== null && (
        <button
          type="button"
          onClick={() => setGalleryOpen(null)}
          className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4 focus:outline-none"
          aria-label="Chiudi galleria"
        >
          <img
            src={GALLERY_IMAGES[galleryOpen].src}
            alt={GALLERY_IMAGES[galleryOpen].alt}
            className="max-w-full max-h-[90vh] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </button>
      )}

      <WhatsAppFab />
      <CookieBanner />
    </div>
  )
}
