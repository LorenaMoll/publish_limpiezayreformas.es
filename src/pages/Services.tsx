import { Home, Building2, Bed, Briefcase, Check, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ServicesPage = () => {
  const services = [
    {
      icon: Home,
      title: "Limpieza de Hogares",
      description: "Mantenimiento completo para tu hogar con la confianza que mereces",
      features: [
        "Limpieza profunda de todas las habitaciones",
        "Cocina y baños desinfectados",
        "Aspirado y fregado de suelos",
        "Limpieza de cristales y espejos",
        "Desempolvado de muebles y superficies",
        "Cambio de ropa de cama (opcional)"
      ],
      frequency: "Servicios puntuales o mantenimiento semanal/quincenal"
    },
    {
      icon: Bed,
      title: "Apartamentos Vacacionales",
      description: "Preparación perfecta entre huéspedes para maximizar tus reseñas",
      features: [
        "Limpieza completa en tiempo récord",
        "Cambio de ropa de cama y toallas",
        "Reposición de amenities básicos",
        "Verificación de funcionamiento de equipos",
        "Limpieza y desinfección total",
        "Preparación para check-in inmediato"
      ],
      frequency: "Rotaciones entre huéspedes - disponibilidad 7 días"
    },
    {
      icon: Building2,
      title: "Hoteles y Complejos",
      description: "Servicios profesionales adaptados a la industria hotelera",
      features: [
        "Limpieza de habitaciones según estándares hoteleros",
        "Zonas comunes y áreas de recepción",
        "Mantenimiento de piscinas y jardines",
        "Limpieza profunda de cocinas comerciales",
        "Servicios de lavandería",
        "Protocolos de desinfección especializados"
      ],
      frequency: "Contratos anuales con flexibilidad estacional"
    },
    {
      icon: Briefcase,
      title: "Oficinas y Comercios",
      description: "Espacios de trabajo limpios que mejoran la productividad",
      features: [
        "Limpieza diaria de oficinas",
        "Desinfección de equipos informáticos",
        "Mantenimiento de aseos y cocinas",
        "Limpieza de cristales y fachadas",
        "Aspirado de moquetas y alfombras",
        "Vaciado y gestión de residuos"
      ],
      frequency: "Servicios diarios, semanales o según necesidades"
    }
  ];

  const additionalServices = [
    "Limpieza de obra y post-construcción",
    "Limpieza de cristales exteriores",
    "Limpieza profunda de alfombras y tapicerías",
    "Desinfección especializada",
    "Servicios de emergencia 24h",
    "Limpieza de eventos y celebraciones"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-coastal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nuestros Servicios</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Servicios de limpieza profesional adaptados a cada necesidad específica en Menorca
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{service.title}</CardTitle>
                      <p className="text-muted-foreground mt-1">{service.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-accent rounded-lg">
                    <p className="text-sm font-medium text-accent-foreground">
                      <strong>Frecuencia:</strong> {service.frequency}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-sand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Servicios Adicionales</h2>
            <p className="text-xl text-muted-foreground">
              También ofrecemos servicios especializados para necesidades específicas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="font-medium">{service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestro Proceso</h2>
            <p className="text-xl text-muted-foreground">
              Un proceso simple y transparente para garantizar tu satisfacción
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Contacto",
                description: "Ponte en contacto con nosotros por WhatsApp, teléfono o formulario web"
              },
              {
                step: "02", 
                title: "Evaluación",
                description: "Visitamos tu espacio para entender tus necesidades y elaborar un presupuesto"
              },
              {
                step: "03",
                title: "Planificación",
                description: "Acordamos fechas, horarios y detalles específicos del servicio"
              },
              {
                step: "04",
                title: "Ejecución",
                description: "Realizamos el trabajo con la máxima calidad y puntualidad"
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-ocean text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Necesitas un presupuesto personalizado?</h2>
          <p className="text-xl mb-8 text-white/90">
            Cada espacio es único. Contáctanos para recibir una propuesta adaptada a tus necesidades específicas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg"
              asChild
            >
              <Link to="/contact">
                Solicitar Presupuesto
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg bg-transparent border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <a
                href="https://wa.me/+34123456789?text=Hola,%20me%20gustaría%20solicitar%20un%20presupuesto%20personalizado%20para%20mis%20servicios%20de%20limpieza"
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

export default ServicesPage;