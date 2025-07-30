import { Heart, Users, Target, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import lorenaPortrait from "@/assets/lorena-portrait.jpg";
import menorcaHero from "@/assets/menorca-hero.jpg";

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: "Pasión por la Limpieza",
      description: "Cada trabajo lo realizamos con dedicación y atención al detalle, porque creemos que un espacio limpio mejora la calidad de vida."
    },
    {
      icon: Users,
      title: "Equipo Local",
      description: "Somos de Menorca, conocemos nuestra isla y entendemos las necesidades específicas de nuestra comunidad."
    },
    {
      icon: Target,
      title: "Compromiso con la Calidad",
      description: "Utilizamos productos eco-friendly y técnicas profesionales para garantizar resultados excepcionales."
    },
    {
      icon: Award,
      title: "Confianza y Transparencia",
      description: "Construimos relaciones duraderas basadas en la confianza, la puntualidad y la transparencia en nuestros servicios."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-coastal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Conoce a Lorena</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              La historia detrás de Limpiezas Lorena: pasión, dedicación y el sueño de crear el mejor servicio de limpieza en Menorca
            </p>
          </div>
        </div>
      </section>

      {/* Lorena's Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={lorenaPortrait} 
                alt="Lorena, fundadora de Limpiezas Lorena" 
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-4 rounded-lg shadow-lg">
                <p className="font-semibold">5+ años de experiencia</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Mi Historia</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Hola, soy Lorena, fundadora de Limpiezas Lorena. Comencé este negocio hace más de cinco años con una visión clara: ofrecer servicios de limpieza de la más alta calidad en nuestra hermosa isla de Menorca.
                </p>
                <p>
                  Lo que comenzó como un proyecto personal se ha convertido en un pequeño pero dedicado equipo que comparte mi pasión por la excelencia. Cada día trabajamos para superar las expectativas de nuestros clientes, porque entendemos que un espacio limpio no solo se ve bien, sino que también mejora el bienestar y la productividad.
                </p>
                <p>
                  Menorca es nuestro hogar, y conocemos perfectamente las necesidades específicas de nuestra comunidad: desde propietarios de apartamentos vacacionales que necesitan rotaciones rápidas y perfectas, hasta hoteles que buscan mantener los más altos estándares de limpieza.
                </p>
              </div>
              
              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link to="/contact">Contactar con Lorena</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-sand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Valores</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Los principios que guían nuestro trabajo y nos ayudan a ofrecer el mejor servicio posible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardContent className="p-8">
                  <value.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Nuestra Visión de Futuro</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Nuestro objetivo es convertirnos en la referencia de servicios de limpieza en Menorca, manteniendo siempre nuestro enfoque personalizado y cercano que nos caracteriza.
                </p>
                <p>
                  Estamos creciendo de manera sostenible, incorporando nuevos miembros al equipo que compartan nuestros valores de calidad, puntualidad y respeto por el cliente. Cada nuevo integrante recibe formación completa para mantener nuestros estándares de excelencia.
                </p>
                <p>
                  Seguimos invirtiendo en formación, productos eco-friendly y tecnología que nos permita ofrecer un servicio cada vez más eficiente y respetuoso con el medio ambiente.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={menorcaHero} 
                alt="Vista de Menorca" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-ocean text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Quieres formar parte de nuestra historia?</h2>
          <p className="text-xl mb-8 text-white/90">
            Contáctanos y descubre por qué cada vez más personas en Menorca confían en nosotros
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg"
              asChild
            >
              <Link to="/contact">Solicitar Información</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg bg-transparent border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <a
                href="https://wa.me/+34123456789?text=Hola%20Lorena,%20me%20gustaría%20conocer%20más%20sobre%20tu%20historia%20y%20servicios"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hablar con Lorena
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;