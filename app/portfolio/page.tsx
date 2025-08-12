import Link from "next/link"
import { ExternalLink, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      title: "Rebrand Completo - TechFlow",
      category: "Identidad de Marca",
      year: "2024",
      description:
        "Rediseño completo de identidad para startup tecnológica, incluyendo logo, paleta de colores, tipografía y aplicaciones.",
      image: "/techflow-rebrand.png",
      tags: ["Branding", "Logo Design", "Print"],
      link: "#",
    },
    {
      id: 2,
      title: "E-commerce Artesanal - Natura",
      category: "Diseño Web",
      year: "2024",
      description:
        "Plataforma e-commerce para productos artesanales con enfoque en sostenibilidad y experiencia de usuario intuitiva.",
      image: "/artisanal-ecommerce.png",
      tags: ["Web Design", "UX/UI", "E-commerce"],
      link: "#",
    },
    {
      id: 3,
      title: "Packaging Premium - Luxe Cosmetics",
      category: "Packaging",
      year: "2023",
      description:
        "Línea completa de packaging para cosméticos de lujo, con acabados especiales y diseño minimalista elegante.",
      image: "/luxe-cosmetics-packaging.png",
      tags: ["Packaging", "Luxury", "Print"],
      link: "#",
    },
    {
      id: 4,
      title: "App Móvil - FitTracker Pro",
      category: "UX/UI Design",
      year: "2023",
      description: "Interfaz completa para aplicación de fitness con dashboard personalizado y gamificación.",
      image: "/fittracker-mobile-app.png",
      tags: ["Mobile", "UX/UI", "Health"],
      link: "#",
    },
    {
      id: 5,
      title: "Campaña Visual - Green Energy",
      category: "Marketing Visual",
      year: "2023",
      description: "Campaña integral para empresa de energías renovables, incluyendo materiales impresos y digitales.",
      image: "/green-energy-campaign.png",
      tags: ["Campaign", "Sustainability", "Digital"],
      link: "#",
    },
    {
      id: 6,
      title: "Identidad Restaurante - Sabor Auténtico",
      category: "Identidad de Marca",
      year: "2022",
      description:
        "Branding completo para restaurante de cocina tradicional, incluyendo menús, señalética y merchandising.",
      image: "/traditional-restaurant-branding.png",
      tags: ["Restaurant", "Branding", "Traditional"],
      link: "#",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl font-bold text-foreground mb-6">Mi Portafolio</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Una selección de mis proyectos más destacados, donde cada diseño cuenta una historia única y resuelve
            desafíos específicos de marca y comunicación visual.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary">{project.category}</Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {project.year}
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-0 px-6 pb-6">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                  >
                    <Link href={project.link}>
                      Ver detalles <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-6">¿Te gusta lo que ves?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Cada proyecto es una oportunidad de crear algo único. Hablemos sobre cómo puedo ayudarte a alcanzar tus
            objetivos de diseño.
          </p>
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/contact">Iniciar conversación</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
