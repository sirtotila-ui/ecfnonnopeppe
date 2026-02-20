import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Award, Heart, Users, Flame } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-secondary/20 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-primary mb-6">
            La Nostra Storia
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Dal 1989 portiamo a Milano l'autentica tradizione della pizza napoletana, 
            con passione, dedizione e rispetto per le ricette originali
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="relative h-[500px] rounded-lg overflow-hidden order-2 lg:order-1">
              <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=800')] bg-cover bg-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                Le Nostre Origini
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Bella Napoli nasce nel 1989 dal sogno della famiglia Esposito, 
                  originaria del quartiere Vomero di Napoli. Antonio Esposito, 
                  pizzaiolo di terza generazione, ha portato a Milano non solo 
                  le sue ricette di famiglia, ma anche un pezzo di cultura napoletana.
                </p>
                <p>
                  Il nostro ristorante è cresciuto mantenendo intatti i valori 
                  che ci hanno sempre guidato: qualità assoluta degli ingredienti, 
                  rispetto della tradizione e calore nell'accoglienza. Oggi siamo 
                  orgogliosi di essere riconosciuti come uno dei punti di riferimento 
                  per la vera pizza napoletana a Milano.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                La Tradizione Napoletana
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  La nostra pizza è preparata seguendo rigorosamente il disciplinare 
                  dell'Associazione Verace Pizza Napoletana (AVPN). Questo significa 
                  che ogni aspetto della preparazione, dalla selezione degli ingredienti 
                  alla cottura, rispetta precisi standard qualitativi.
                </p>
                <p>
                  L'impasto viene preparato ogni giorno con farina di grano tenero tipo 0 
                  o 00, acqua, lievito di birra fresco e sale. Dopo una lievitazione 
                  naturale di minimo 48 ore, ogni panetto viene steso rigorosamente a mano 
                  e cotto a 450°C nel nostro forno a legna per 60-90 secondi.
                </p>
                <p>
                  Questa tecnica ci permette di ottenere il caratteristico cornicione alto 
                  e morbido, mentre il centro rimane sottile e leggermente croccante, 
                  creando quella che è considerata la perfetta pizza napoletana.
                </p>
              </div>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=800')] bg-cover bg-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold text-primary mb-4">
              I Nostri Valori
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Principi che guidano il nostro lavoro ogni giorno
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-none shadow-lg bg-card">
              <CardContent className="pt-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                  <Award className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">Qualità</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Solo ingredienti DOP e IGP selezionati direttamente dai produttori campani
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-card">
              <CardContent className="pt-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                  <Heart className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">Passione</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ogni pizza è preparata con l'amore e la dedizione di chi ama il proprio mestiere
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-card">
              <CardContent className="pt-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">Famiglia</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Accogliamo ogni cliente come un membro della nostra grande famiglia napoletana
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-card">
              <CardContent className="pt-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                  <Flame className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">Tradizione</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ricette tramandate da generazioni e tecniche artigianali autentiche
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold text-primary mb-4">
              Il Nostro Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Maestri pizzaioli con certificazione AVPN
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-secondary/30 to-primary/10 relative">
                <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=400')] bg-cover bg-center opacity-60" />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-serif font-bold mb-2">Antonio Esposito</h3>
                <p className="text-primary font-medium mb-3">Fondatore & Maestro Pizzaiolo</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pizzaiolo di terza generazione, ha portato a Milano la tradizione 
                  di famiglia. Certificato AVPN dal 1995.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-secondary/30 to-primary/10 relative">
                <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=400')] bg-cover bg-center opacity-60" />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-serif font-bold mb-2">Marco Esposito</h3>
                <p className="text-primary font-medium mb-3">Head Pizzaiolo</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Figlio di Antonio, ha perfezionato l'arte della pizza a Napoli. 
                  Vincitore di numerosi premi nazionali.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-secondary/30 to-primary/10 relative">
                <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=400')] bg-cover bg-center opacity-60" />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-serif font-bold mb-2">Giuseppe Romano</h3>
                <p className="text-primary font-medium mb-3">Master Pizzaiolo</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Specializzato in pizze gourmet, porta innovazione rispettando 
                  la tradizione. Certificato AVPN dal 2008.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-serif font-bold mb-6">
              Certificazioni e Riconoscimenti
            </h2>
            <div className="space-y-4 text-lg leading-relaxed opacity-90">
              <p>
                Siamo orgogliosamente certificati dall'Associazione Verace Pizza Napoletana (AVPN), 
                che garantisce l'autenticità e la qualità della nostra pizza secondo gli standard 
                napoletani più rigorosi.
              </p>
              <p>
                Nel corso degli anni abbiamo ricevuto numerosi riconoscimenti, tra cui il 
                premio "Miglior Pizza Napoletana di Milano" per tre anni consecutivi e 
                l'inserimento nella guida "Le Migliori Pizzerie d'Italia" dal 2015.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
