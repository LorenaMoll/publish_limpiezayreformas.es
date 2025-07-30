import { ArrowRight, Home, Building2, Bed, Briefcase, Star, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import professionalCleaningBg from "@/assets/professional-cleaning-bg.jpg";

const HomePage = () => {
  const services = [
    {
      icon: Home,
      title: "Hogares",
      description: "Limpieza completa de casas y pisos"
    },
    {
      icon: Bed,
      title: "Apartamentos Vacacionales", 
      description: "Preparación entre huéspedes"
    },
    {
      icon: Building2,
      title: "Hoteles",
      description: "Servicios hoteleros profesionales"
    },
    {
      icon: Briefcase,
      title: "Oficinas",
      description: "Espacios de trabajo limpios"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${professionalCleaningBg})` }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="block">Limpiezas Lorena</span>
            <span className="block text-xl md:text-2xl font-normal text-white/90">
              Limpieza profesional en Menorca
            </span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Hogares • Apartamentos • Hoteles • Oficinas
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

      {/* Services */}
      <section className="py-16 bg-gradient-fresh">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Servicios</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <service.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Sobre Lorena</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Servicio de limpieza profesional en Menorca. Comprometidos con la calidad y la confianza.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Confianza</h3>
              <p className="text-sm text-muted-foreground">Asegurados y verificables</p>
            </div>
            <div className="flex flex-col items-center">
              <Star className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Calidad</h3>
              <p className="text-sm text-muted-foreground">Productos eco-friendly</p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Puntualidad</h3>
              <p className="text-sm text-muted-foreground">Cumplimos horarios</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-gradient-cleaning text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Solicita tu presupuesto</h2>
          <p className="text-lg mb-8 text-white/90">
            Contáctanos para un presupuesto sin compromiso
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg"
            asChild
          >
            <a
              href="https://wa.me/+34123456789?text=Hola,%20me%20gustaría%20solicitar%20información%20sobre%20sus%20servicios%20de%20limpieza"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;