import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function MenuPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-secondary/20 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-primary mb-6">
            Il Nostro Menu
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Scopri le nostre pizze napoletane autentiche, preparate con ingredienti 
            selezionati e cotte nel forno a legna tradizionale
          </p>
        </div>
      </section>

      {/* Menu Tabs */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="classiche" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-12">
              <TabsTrigger value="classiche">Classiche</TabsTrigger>
              <TabsTrigger value="speciali">Speciali</TabsTrigger>
              <TabsTrigger value="bianche">Bianche</TabsTrigger>
              <TabsTrigger value="antipasti">Antipasti</TabsTrigger>
            </TabsList>

            {/* Pizze Classiche */}
            <TabsContent value="classiche" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Margherita</h3>
                      <span className="text-2xl font-bold text-primary">€12</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Pomodoro San Marzano DOP, mozzarella di bufala campana DOP, 
                      basilico fresco, olio extravergine d'oliva
                    </p>
                    <Badge variant="secondary">Vegetariana</Badge>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Marinara</h3>
                      <span className="text-2xl font-bold text-primary">€10</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Pomodoro San Marzano DOP, aglio, origano, olio extravergine d'oliva
                    </p>
                    <div className="flex gap-2">
                      <Badge variant="secondary">Vegetariana</Badge>
                      <Badge variant="secondary">Vegana</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Diavola</h3>
                      <span className="text-2xl font-bold text-primary">€14</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Pomodoro, mozzarella fior di latte, salame piccante napoletano, 
                      olio al peperoncino
                    </p>
                    <Badge variant="destructive">Piccante</Badge>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Capricciosa</h3>
                      <span className="text-2xl font-bold text-primary">€15</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Pomodoro, mozzarella, funghi champignon, prosciutto cotto, 
                      carciofi, olive nere
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Quattro Stagioni</h3>
                      <span className="text-2xl font-bold text-primary">€15</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Pomodoro, mozzarella, funghi, carciofi, prosciutto cotto, olive nere
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Napoli</h3>
                      <span className="text-2xl font-bold text-primary">€13</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Pomodoro, mozzarella fior di latte, acciughe di Cetara, 
                      capperi, olive nere, origano
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Pizze Speciali */}
            <TabsContent value="speciali" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-2xl font-serif font-bold">Bufala e Pachino</h3>
                        <Badge className="mt-2">Chef's Special</Badge>
                      </div>
                      <span className="text-2xl font-bold text-primary">€18</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Mozzarella di bufala campana DOP, pomodorini pachino, 
                      basilico fresco, parmigiano reggiano 24 mesi
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-2xl font-serif font-bold">Tartufo Nero</h3>
                        <Badge className="mt-2">Chef's Special</Badge>
                      </div>
                      <span className="text-2xl font-bold text-primary">€22</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Mozzarella fior di latte, funghi porcini, crema di tartufo nero, 
                      scaglie di tartufo fresco, olio tartufato
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Salsiccia e Friarielli</h3>
                      <span className="text-2xl font-bold text-primary">€16</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Mozzarella fior di latte, salsiccia napoletana artigianale, 
                      friarielli saltati, provola affumicata
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Parma e Rucola</h3>
                      <span className="text-2xl font-bold text-primary">€17</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Mozzarella fior di latte, prosciutto di Parma 18 mesi, 
                      rucola fresca, scaglie di parmigiano, pomodorini
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Pescatora</h3>
                      <span className="text-2xl font-bold text-primary">€19</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Pomodoro, frutti di mare freschi (cozze, vongole, gamberi), 
                      aglio, prezzemolo, olio EVO
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Nduja e Burrata</h3>
                      <span className="text-2xl font-bold text-primary">€17</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Pomodoro, mozzarella, nduja di Spilinga, burrata pugliese, 
                      basilico fresco
                    </p>
                    <Badge variant="destructive">Piccante</Badge>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Pizze Bianche */}
            <TabsContent value="bianche" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Quattro Formaggi</h3>
                      <span className="text-2xl font-bold text-primary">€16</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Mozzarella fior di latte, gorgonzola DOP, fontina valdostana, 
                      parmigiano reggiano 24 mesi
                    </p>
                    <Badge variant="secondary">Vegetariana</Badge>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Patate e Rosmarino</h3>
                      <span className="text-2xl font-bold text-primary">€14</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Mozzarella fior di latte, patate affettate sottili, 
                      rosmarino fresco, olio EVO
                    </p>
                    <Badge variant="secondary">Vegetariana</Badge>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Mortadella e Pistacchio</h3>
                      <span className="text-2xl font-bold text-primary">€17</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Mozzarella fior di latte, mortadella di Bologna IGP, 
                      crema di pistacchio di Bronte, scaglie di parmigiano
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Porcini e Speck</h3>
                      <span className="text-2xl font-bold text-primary">€18</span>
                    </div>
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      Mozzarella fior di latte, funghi porcini freschi, 
                      speck dell'Alto Adige IGP, scaglie di parmigiano
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Antipasti */}
            <TabsContent value="antipasti" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Bruschetta Napoletana</h3>
                      <span className="text-2xl font-bold text-primary">€8</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Pane casareccio tostato, pomodorini pachino, basilico, 
                      aglio, olio extravergine d'oliva
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Frittura Napoletana</h3>
                      <span className="text-2xl font-bold text-primary">€12</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Montanarine (pizzette fritte), crocchè di patate, 
                      arancini al ragù, zeppoline
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Tagliere di Salumi</h3>
                      <span className="text-2xl font-bold text-primary">€15</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Selezione di salumi campani: prosciutto di Parma, salame napoli, 
                      soppressata, coppa, con focaccia calda
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Parmigiana di Melanzane</h3>
                      <span className="text-2xl font-bold text-primary">€10</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Melanzane fritte, pomodoro San Marzano, mozzarella fior di latte, 
                      parmigiano, basilico
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Insalata Caprese</h3>
                      <span className="text-2xl font-bold text-primary">€12</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Mozzarella di bufala campana DOP, pomodori cuore di bue, 
                      basilico fresco, olio EVO
                    </p>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-serif font-bold">Friarielli Saltati</h3>
                      <span className="text-2xl font-bold text-primary">€7</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Friarielli (cime di rapa) saltati in padella con aglio, 
                      olio extravergine e peperoncino
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Note */}
          <div className="mt-16 p-8 bg-muted/30 rounded-lg text-center">
            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Tutti i nostri piatti sono preparati con ingredienti freschi e di prima qualità. 
              Per intolleranze e allergie, consultare il personale. Disponibili pizze senza glutine (+€3).
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
