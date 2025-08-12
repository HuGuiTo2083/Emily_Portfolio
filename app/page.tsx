import Link from "next/link"
import { ArrowRight, Award, Users, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Diseño que <span className="text-primary">inspira</span> y{" "}
                 transforma
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Soy Emily Smith, diseñadora creativa con más de 8 años de experiencia creando identidades visuales
                  memorables y experiencias digitales que conectan marcas con sus audiencias de manera auténtica.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/portfolio">
                    Ver mi trabajo <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  <Link href="/contact">Trabajemos juntos</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-8">
                <img
                  src="/emily-smith-portrait.png"
                  alt="Emily Smith - Diseñadora Creativa"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-foreground mb-2">15+</h3>
                <p className="text-muted-foreground">Premios de diseño ganados</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-foreground mb-2">200+</h3>
                <p className="text-muted-foreground">Clientes satisfechos</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-foreground mb-2">8+</h3>
                <p className="text-muted-foreground">Años de experiencia</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Servicios especializados</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Desde identidad de marca hasta experiencias digitales completas, creo soluciones visuales que impulsan el
              crecimiento de tu negocio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Identidad de Marca",
                description:
                  "Logos, paletas de colores y sistemas visuales cohesivos que reflejan la esencia de tu marca.",
                image: "/project-grid/marca_identidad.jpg",
              },
              {
                title: "Diseño Web",
                description: "Sitios web responsive y experiencias digitales que convierten visitantes en clientes.",
                image: "/project-grid/project-2.png",
              },
              {
                title: "Packaging",
                description: "Diseños de empaque que destacan en el punto de venta y crean conexión emocional.",
                image: "/creative-packaging-mockup.png",
              },
            ].map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold mb-6">¿Listo para transformar tu marca?</h2>
          <p className="text-xl mb-8 opacity-90">
            Trabajemos juntos para crear algo extraordinario que haga que tu marca destaque y conecte profundamente con
            tu audiencia.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link href="/contact">
              Comenzar proyecto <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
