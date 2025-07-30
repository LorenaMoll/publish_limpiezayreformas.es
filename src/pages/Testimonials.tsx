import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const TestimonialsPage = () => {
  const testimonials = [
    {
      name: "María González",
      location: "Mahón",
      service: "Apartamento Vacacional",
      rating: 5,
      text: "Lorena y su equipo son increíbles. Mi apartamento vacacional siempre está perfecto para los huéspedes. Han mejorado muchísimo mis reseñas en las plataformas de alquiler. Totalmente recomendable.",
      date: "Hace 2 semanas"
    },
    {
      name: "Hotel Mediterráneo",
      location: "Ciutadella", 
      service: "Servicios Hoteleros",
      rating: 5,
      text: "Trabajamos con Limpiezas Lorena desde hace 3 años. Su profesionalidad y puntualidad son excepcionales. Nuestros huéspedes siempre comentan lo impecable que encuentran las habitaciones.",
      date: "Hace 1 mes"
    },
    {
      name: "Carlos Ramírez",
      location: "Es Castell",
      service: "Limpieza de Hogar",
      rating: 5,
      text: "Desde que contraté a Lorena para la limpieza quincenal de mi casa, mi calidad de vida ha mejorado mucho. Son puntuales, cuidadosos y usan productos que no dañan el medio ambiente.",
      date: "Hace 3 semanas"
    },
    {
      name: "Oficinas Balear",
      location: "Mahón",
      service: "Limpieza de Oficinas",
      rating: 5,
      text: "La limpieza de nuestras oficinas es impecable. El equipo es muy profesional y discreto. Trabajan fuera de horario laboral sin causar molestias. Excelente servicio.",
      date: "Hace 1 semana"
    },
    {
      name: "Ana Martín",
      location: "Fornells",
      service: "Apartamento Vacacional",
      rating: 5,
      text: "Tengo varios apartamentos de alquiler turístico y Lorena se encarga de todos. Su coordinación es perfecta, siempre listos a tiempo para el siguiente huésped. Una tranquilidad total.",
      date: "Hace 2 semanas"
    },
    {
      name: "Restaurante Es Port",
      location: "Ciutadella",
      service: "Limpieza Comercial",
      rating: 5,
      text: "La limpieza profunda de nuestra cocina y el mantenimiento diario del comedor son excelentes. Cumplen con todos los estándares de higiene que exige nuestro negocio.",
      date: "Hace 1 mes"
    }
  ];

  const stats = [
    { number: "500+", label: "Clientes Satisfechos" },
    { number: "5.0", label: "Puntuación Media" },
    { number: "3+", label: "Años de Experiencia" },
    { number: "100%", label: "Recomendación" }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-coastal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Lo que Dicen Nuestros Clientes</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              La satisfacción de nuestros clientes es nuestra mejor carta de presentación
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Quote className="h-8 w-8 text-primary/20" />
                    {renderStars(testimonial.rating)}
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-primary">{testimonial.service}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.date}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Maintain Quality */}
      <section className="py-20 bg-sand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Cómo Mantenemos Esta Calidad?</h2>
            <p className="text-xl text-muted-foreground">
              Nuestro compromiso con la excelencia se basa en procesos probados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Formación Continua</h3>
              <p className="text-muted-foreground">
                Todo nuestro equipo recibe formación regular sobre técnicas de limpieza, productos eco-friendly y atención al cliente.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Control de Calidad</h3>
              <p className="text-muted-foreground">
                Realizamos inspecciones regulares y seguimiento post-servicio para asegurar que cumplimos con nuestros estándares.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Feedback Constante</h3>
              <p className="text-muted-foreground">
                Mantenemos comunicación abierta con nuestros clientes para identificar áreas de mejora y adaptarnos a sus necesidades.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-ocean text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Quieres ser nuestro próximo cliente satisfecho?</h2>
          <p className="text-xl mb-8 text-white/90">
            Únete a más de 500 clientes que ya confían en Limpiezas Lorena para mantener sus espacios impecables
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg"
              asChild
            >
              <Link to="/contact">Solicitar Servicio</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg bg-transparent border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <a
                href="https://wa.me/+34123456789?text=Hola,%20he%20visto%20las%20excelentes%20reseñas%20y%20me%20gustaría%20contratar%20sus%20servicios"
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

export default TestimonialsPage;