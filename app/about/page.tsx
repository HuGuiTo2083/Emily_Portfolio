import { Award, Heart, Lightbulb, Target } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Pasión por el detalle",
      description:
        "Cada pixel, cada color y cada tipografía son cuidadosamente seleccionados para crear experiencias visuales memorables.",
    },
    {
      icon: Lightbulb,
      title: "Innovación constante",
      description:
        "Me mantengo al día con las últimas tendencias y tecnologías para ofrecer soluciones frescas y contemporáneas.",
    },
    {
      icon: Target,
      title: "Enfoque estratégico",
      description:
        "Cada diseño tiene un propósito claro: comunicar efectivamente y generar resultados medibles para tu negocio.",
    },
    {
      icon: Award,
      title: "Excelencia comprobada",
      description:
        "Mi trabajo ha sido reconocido con múltiples premios internacionales de diseño y comunicación visual.",
    },
  ]

  const timeline = [
    {
      year: "2016",
      title: "Inicios profesionales",
      description:
        "Comencé mi carrera en una agencia boutique de San Francisco, especializándome en identidad de marca para startups tecnológicas.",
    },
    {
      year: "2018",
      title: "Primer premio internacional",
      description:
        "Mi trabajo para la startup EcoTech ganó el Gold Award en los International Design Awards, marcando un hito en mi carrera.",
    },
    {
      year: "2020",
      title: "Freelance y expansión",
      description:
        "Lancé mi estudio independiente, expandiendo mis servicios a packaging, diseño web y experiencias digitales completas.",
    },
    {
      year: "2022",
      title: "Reconocimiento global",
      description:
        'Fui seleccionada como una de las "30 Under 30" diseñadoras más influyentes por Design Magazine y Adobe.',
    },
    {
      year: "2024",
      title: "Presente",
      description:
        "Continúo creando diseños que transforman marcas, con un enfoque especial en sostenibilidad y responsabilidad social.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="font-serif text-5xl font-bold text-foreground">Sobre Emily Smith</h1>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Soy una diseñadora creativa apasionada por transformar ideas en experiencias visuales que conectan,
                  inspiran y generan resultados. Con más de 8 años de experiencia, he tenido el privilegio de trabajar
                  con marcas de todos los tamaños, desde startups emergentes hasta corporaciones Fortune 500.
                </p>
                <p>
                  Mi enfoque va más allá de crear algo "bonito". Creo en el poder del diseño estratégico para resolver
                  problemas reales, comunicar valores auténticos y construir conexiones emocionales duraderas entre las
                  marcas y sus audiencias.
                </p>
                <p>
                  Basada en San Francisco, trabajo con clientes de todo el mundo, combinando creatividad sin límites con
                  metodologías probadas para entregar resultados que superan expectativas.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 p-8">
                <img
                  src="/emily-smith-designer.png"
                  alt="Emily Smith en su estudio"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Mis valores fundamentales</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Estos principios guían cada proyecto y cada decisión creativa que tomo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8 pb-6">
                  <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Mi trayectoria profesional</h2>
            <p className="text-xl text-muted-foreground">
              Un recorrido de crecimiento, aprendizaje y logros que han moldeado mi visión del diseño.
            </p>
          </div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-primary rounded-full group-hover:scale-125 transition-transform duration-200" />
                  {index < timeline.length - 1 && <div className="w-0.5 h-16 bg-border mt-4" />}
                </div>
                <div className="flex-1 pb-8">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-2xl font-bold text-primary">{item.year}</span>
                    <h3 className="font-serif text-xl font-semibold text-foreground">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Servicios especializados</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ofrezco soluciones integrales de diseño adaptadas a las necesidades específicas de cada cliente.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Identidad de Marca",
                services: [
                  "Diseño de logotipos",
                  "Paletas de colores",
                  "Tipografía corporativa",
                  "Manual de marca",
                  "Aplicaciones visuales",
                ],
              },
              {
                title: "Diseño Digital",
                services: [
                  "Diseño web responsive",
                  "Interfaces de usuario (UI)",
                  "Experiencia de usuario (UX)",
                  "Aplicaciones móviles",
                  "E-commerce",
                ],
              },
              {
                title: "Diseño Impreso",
                services: [
                  "Packaging y etiquetas",
                  "Material promocional",
                  "Catálogos y brochures",
                  "Señalética",
                  "Merchandising",
                ],
              },
              {
                title: "Consultoría Creativa",
                services: [
                  "Estrategia de marca",
                  "Auditoría visual",
                  "Workshops creativos",
                  "Dirección artística",
                  "Mentoring de equipos",
                ],
              },
              {
                title: "Marketing Visual",
                services: [
                  "Campañas publicitarias",
                  "Contenido para redes sociales",
                  "Presentaciones corporativas",
                  "Infografías",
                  "Video branding",
                ],
              },
              {
                title: "Proyectos Especiales",
                services: [
                  "Eventos y exposiciones",
                  "Instalaciones artísticas",
                  "Colaboraciones creativas",
                  "Proyectos sostenibles",
                  "Innovación visual",
                ],
              },
            ].map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-4">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.services.map((service, serviceIndex) => (
                      <li key={serviceIndex} className="text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
