'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact form submitted:', formData)
    alert('Grazie per averci contattato! Ti risponderemo al più presto.')
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-secondary/20 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-primary mb-6">
            Contattaci
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Siamo qui per rispondere a tutte le tue domande e richieste
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold mb-2">Indirizzo</h3>
                <p className="text-sm text-muted-foreground">
                  Via Roma 123<br />
                  20121 Milano, Italia
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold mb-2">Telefono</h3>
                <a href="tel:+390212345678" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  +39 02 1234 5678
                </a>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold mb-2">Email</h3>
                <a href="mailto:info@bellanapoli.it" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  info@bellanapoli.it
                </a>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-bold mb-2">Orari</h3>
                <p className="text-sm text-muted-foreground">
                  Lun-Ven: 12:00-23:00<br />
                  Sab-Dom: 12:00-23:30
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <MessageCircle className="h-8 w-8 text-primary" />
                  <h2 className="text-3xl font-serif font-bold text-primary">
                    Inviaci un Messaggio
                  </h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome e Cognome *</Label>
                    <Input
                      id="name"
                      placeholder="Mario Rossi"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="mario.rossi@email.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefono</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+39 123 456 7890"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Oggetto *</Label>
                    <Input
                      id="subject"
                      placeholder="Di cosa vuoi parlare?"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Messaggio *</Label>
                    <Textarea
                      id="message"
                      placeholder="Scrivi qui il tuo messaggio..."
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      required
                      rows={6}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                    Invia Messaggio
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    Ti risponderemo entro 24 ore
                  </p>
                </form>
              </CardContent>
            </Card>

            {/* Map and Additional Info */}
            <div className="space-y-6">
              {/* Map */}
              <Card className="overflow-hidden">
                <div className="aspect-video bg-muted relative">
                  <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=600')] bg-cover bg-center opacity-50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-primary mx-auto mb-2" />
                      <p className="text-sm font-medium">Mappa interattiva</p>
                      <p className="text-xs text-muted-foreground">Via Roma 123, Milano</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Come Raggiungerci */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-4">Come Raggiungerci</h3>
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="font-medium text-foreground mb-1">In Metro</p>
                      <p className="text-muted-foreground">
                        Linea M1 (Rossa) - Fermata Duomo<br />
                        Linea M3 (Gialla) - Fermata Duomo<br />
                        5 minuti a piedi dalla stazione
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">In Autobus</p>
                      <p className="text-muted-foreground">
                        Linee 54, 60, 65 - Fermata Duomo
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">In Auto</p>
                      <p className="text-muted-foreground">
                        Parcheggio convenzionato "Duomo Parking"<br />
                        a 200 metri dal ristorante
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Quick */}
              <Card className="bg-muted/30">
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-4">Domande Frequenti</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="font-medium text-foreground">Accettate prenotazioni?</p>
                      <p className="text-muted-foreground">Sì, consigliamo di prenotare tramite il nostro form online.</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Avete opzioni vegane?</p>
                      <p className="text-muted-foreground">Sì, offriamo diverse pizze vegane con mozzarella vegetale.</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Fate consegne a domicilio?</p>
                      <p className="text-muted-foreground">Sì, consegniamo in un raggio di 5 km tramite le principali app.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">
            Preferisci Chiamarci?
          </h2>
          <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            Il nostro team è disponibile durante gli orari di apertura per rispondere 
            a tutte le tue domande e accettare prenotazioni telefoniche
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <a href="tel:+390212345678">
              <Phone className="h-5 w-5 mr-2" />
              +39 02 1234 5678
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
