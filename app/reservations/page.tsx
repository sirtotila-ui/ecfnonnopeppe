'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar, Clock, Users, Phone, Mail } from 'lucide-react'
import { useState } from 'react'

export default function ReservationsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    notes: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Reservation submitted:', formData)
    alert('Grazie per la tua prenotazione! Ti contatteremo a breve per la conferma.')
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
            Prenota il Tuo Tavolo
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Assicurati un posto nella nostra pizzeria e goditi un'esperienza autentica napoletana
          </p>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-3xl font-serif font-bold text-primary mb-6">
                  Dettagli Prenotazione
                </h2>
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
                    <Label htmlFor="phone">Telefono *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+39 123 456 7890"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Data *</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time">Ora *</Label>
                      <Select value={formData.time} onValueChange={(value) => handleChange('time', value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleziona" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12:00">12:00</SelectItem>
                          <SelectItem value="12:30">12:30</SelectItem>
                          <SelectItem value="13:00">13:00</SelectItem>
                          <SelectItem value="13:30">13:30</SelectItem>
                          <SelectItem value="14:00">14:00</SelectItem>
                          <SelectItem value="14:30">14:30</SelectItem>
                          <SelectItem value="19:00">19:00</SelectItem>
                          <SelectItem value="19:30">19:30</SelectItem>
                          <SelectItem value="20:00">20:00</SelectItem>
                          <SelectItem value="20:30">20:30</SelectItem>
                          <SelectItem value="21:00">21:00</SelectItem>
                          <SelectItem value="21:30">21:30</SelectItem>
                          <SelectItem value="22:00">22:00</SelectItem>
                          <SelectItem value="22:30">22:30</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guests">Numero di Ospiti *</Label>
                    <Select value={formData.guests} onValueChange={(value) => handleChange('guests', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleziona" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 persona</SelectItem>
                        <SelectItem value="2">2 persone</SelectItem>
                        <SelectItem value="3">3 persone</SelectItem>
                        <SelectItem value="4">4 persone</SelectItem>
                        <SelectItem value="5">5 persone</SelectItem>
                        <SelectItem value="6">6 persone</SelectItem>
                        <SelectItem value="7">7 persone</SelectItem>
                        <SelectItem value="8">8 persone</SelectItem>
                        <SelectItem value="9+">9+ persone</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Note Speciali</Label>
                    <Textarea
                      id="notes"
                      placeholder="Allergie, intolleranze, occasioni speciali..."
                      value={formData.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                    Invia Prenotazione
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    Riceverai una conferma via email entro 24 ore
                  </p>
                </form>
              </CardContent>
            </Card>

            {/* Info Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold mb-2">Orari di Apertura</h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <p><span className="font-medium text-foreground">Lunedì - Venerdì:</span> 12:00 - 15:00, 19:00 - 23:00</p>
                        <p><span className="font-medium text-foreground">Sabato - Domenica:</span> 12:00 - 23:30</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold mb-2">Turni</h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <p><span className="font-medium text-foreground">Pranzo:</span> 12:00 - 15:00</p>
                        <p><span className="font-medium text-foreground">Cena:</span> 19:00 - 23:00</p>
                        <p className="text-xs mt-3">La durata media del tavolo è di 2 ore</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold mb-2">Gruppi Numerosi</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Per gruppi superiori a 8 persone, ti preghiamo di contattarci 
                        direttamente per organizzare al meglio la tua visita.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-muted/30">
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-4">Contattaci Direttamente</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="h-5 w-5 text-primary" />
                      <a href="tel:+390212345678" className="hover:text-primary transition-colors">
                        +39 02 1234 5678
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="h-5 w-5 text-primary" />
                      <a href="mailto:info@bellanapoli.it" className="hover:text-primary transition-colors">
                        info@bellanapoli.it
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-3">Note Importanti</h3>
                  <ul className="space-y-2 text-sm opacity-90">
                    <li className="flex items-start gap-2">
                      <span className="mt-1">•</span>
                      <span>La prenotazione sarà confermata via email entro 24 ore</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">•</span>
                      <span>In caso di ritardo superiore a 15 minuti, ti preghiamo di avvisarci</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">•</span>
                      <span>Per cancellazioni, contattaci almeno 3 ore prima</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
