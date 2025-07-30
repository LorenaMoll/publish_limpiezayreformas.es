import { ArrowRight, Home, Building2, Bed, Briefcase, Star, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import menorcaHero from "@/assets/menorca-hero.jpg";
import cleaningSupplies from "@/assets/cleaning-supplies.jpg";

const HomePage = () => {
  const services = [
    {
      icon: Home,
      title: "Limpieza de Hogares",
      description: "Limpieza profunda y mantenimiento regular para tu hogar"
    },
    {
      icon: Bed,
      title: "Apartamentos Vacacionales",
      description: "Preparación perfecta entre huéspedes para maximizar tus reseñas"
    },
    {
      icon: Building2,
      title: "Hoteles y Complejos",
      description: "Servicios profesionales para la industria hotelera"
    },
    {
      icon: Briefcase,
      title: "Oficinas",
      description: "Espacios de trabajo limpios y profesionales"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Confianza Garantizada",
      description: "Totalmente asegurados y con referencias verificables"
    },
    {
      icon: Star,
      title: "Calidad Superior",
      description: "Utilizamos productos eco-friendly y técnicas profesionales"
    },
    {
      icon: Clock,
      title: "Puntualidad",
      description: "Respetamos tu tiempo y cumplimos con los horarios acordados"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${menorcaHero})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="block">Limpiezas Lorena</span>
            <span className="block text-2xl md:text-3xl font-normal text-white/90">
              Tu servicio de confianza en Menorca
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Servicios de limpieza profesional para hogares, apartamentos vacacionales, hoteles y oficinas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg">
              <Link to="/contact">
                Solicitar Presupuesto
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg bg-white/10 border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <a
                href="https://wa.me/+34123456789?text=Hola,%20me%20gustaría%20solicitar%20información%20sobre%20sus%20servicios%20de%20limpieza"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Directo
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gradient-coastal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Servicios</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ofrecemos una amplia gama de servicios de limpieza adaptados a tus necesidades específicas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <service.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link to="/services">
                Ver Todos los Servicios
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Por qué elegir Limpiezas Lorena?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Somos un equipo local de Menorca comprometido con la excelencia. Conocemos las necesidades específicas de nuestra isla y ofrecemos un servicio personalizado que supera las expectativas.
              </p>
              
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <feature.icon className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link to="/about">
                    Conocer a Lorena
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={cleaningSupplies} 
                alt="Productos de limpieza profesional" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-ocean text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para un espacio impecable?</h2>
          <p className="text-xl mb-8 text-white/90">
            Contáctanos hoy mismo para un presupuesto personalizado sin compromiso
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg"
              asChild
            >
              <Link to="/contact">Solicitar Presupuesto</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg bg-transparent border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <a
                href="https://wa.me/+34123456789?text=Hola,%20me%20gustaría%20solicitar%20información%20sobre%20sus%20servicios%20de%20limpieza"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Directo
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;