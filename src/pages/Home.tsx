import { MessageCircle, Sparkles, CheckCircle, Clock, Building2, Home, Users, Hotel } from "lucide-react";
import { Button } from "@/components/ui/button";
import cleaningHeroBg from "@/assets/cleaning-hero-bg.jpg";

const HomePage = () => {
  const whatsappUrl = "https://wa.me/+34647293851?text=Hola%20Lorena,%20necesito%20servicios%20de%20limpieza%20profesional.%20¿Podrías%20proporcionarme%20más%20información?";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Background */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${cleaningHeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/90 to-turquoise/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent"></div>
        
        <div className="relative z-10 text-center py-20 px-4 max-w-6xl mx-auto animate-fade-in">
          <div className="mb-12">
            <h1 className="font-display text-6xl md:text-8xl font-bold text-foreground leading-tight drop-shadow-sm mb-8">
              Lorena Moll
            </h1>
            <div className="w-32 h-1.5 bg-gradient-turquoise mx-auto mb-10 rounded-full shadow-lg"></div>
            <p className="text-2xl md:text-3xl text-foreground/90 mb-6 font-light">
              Limpieza y Mantenimiento Profesional
            </p>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              en Ciutadella de Menorca y alrededores
            </p>
            
            {/* New Logo Section */}
            <div className="flex flex-col items-center mb-8">
              <p className="text-lg md:text-xl text-muted-foreground mb-6 text-center max-w-2xl">
                Servicios de limpieza profesional en Menorca. Confianza, calidad y atención personalizada para tu hogar o negocio.
              </p>
              <img 
                src="/lovable-uploads/0f4c5005-2f58-4862-823e-a471b1b44f70.png" 
                alt="Lorena Moll Cleaning Services - Profesional Logo" 
                className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-lg"
              />
            </div>
          </div>
          
          {/* Subtitle Tags */}
          <div className="flex flex-wrap justify-center gap-6 text-lg font-medium mb-16">
            <span className="bg-white/80 backdrop-blur-sm text-primary px-6 py-3 rounded-full shadow-lg border border-primary/20">
              Oficinas
            </span>
            <span className="bg-white/80 backdrop-blur-sm text-secondary px-6 py-3 rounded-full shadow-lg border border-secondary/20">
              Comunidades
            </span>
            <span className="bg-white/80 backdrop-blur-sm text-accent px-6 py-3 rounded-full shadow-lg border border-accent/20">
              Hogares Privados
            </span>
          </div>

          {/* Main Call-to-Action */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-12 mb-20 shadow-2xl border border-white/50 max-w-2xl mx-auto">
            <Sparkles className="h-10 w-10 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-display font-semibold mb-6">¿Necesitas limpieza profesional?</h2>
            <p className="text-xl mb-10 text-muted-foreground">
              Envíame un mensaje directo por WhatsApp y hablemos de tus necesidades
            </p>
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-white text-xl px-12 py-8 mb-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 animate-float"
              asChild
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <MessageCircle className="h-7 w-7" />
                Enviar Mensaje WhatsApp
              </a>
            </Button>
            <p className="text-sm text-muted-foreground italic">¡Haz clic y hablemos!</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="py-24 px-4 max-w-6xl mx-auto relative">
        <div className="absolute inset-0 bg-gradient-to-r from-turquoise/5 to-sand/5 rounded-3xl"></div>
        <div className="relative">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">Servicios</h2>
            <div className="w-20 h-1.5 bg-gradient-turquoise mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Soluciones de limpieza profesional adaptadas a tus necesidades
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
            <div className="text-center p-10 rounded-3xl bg-white shadow-xl border border-border/20 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Building2 className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4">Oficinas y Comercios</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Limpieza profesional para espacios de trabajo y áreas comerciales</p>
            </div>
            
            <div className="text-center p-10 rounded-3xl bg-white shadow-xl border border-border/20 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4">Comunidades de vecinos</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Escaleras, zonas comunes y mantenimiento de edificios</p>
            </div>
            
            <div className="text-center p-10 rounded-3xl bg-white shadow-xl border border-border/20 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Home className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4">Hogares Privados</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Servicios de limpieza regular o puntual para residencias</p>
            </div>
            
            <div className="text-center p-10 rounded-3xl bg-white shadow-xl border border-border/20 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-turquoise/20 to-turquoise/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Hotel className="h-10 w-10 text-turquoise" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4">Aparthoteles</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Limpieza especializada para apartamentos turísticos y alojamientos</p>
            </div>
          </div>

          {/* WhatsApp Button */}
          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-white px-10 py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-lg"
              asChild
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <MessageCircle className="h-6 w-6" />
                Contactar por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="ventajas" className="py-24 px-4 bg-gradient-to-br from-sand/10 via-turquoise/5 to-primary/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">Ventajas para Clientes Regulares</h2>
            <div className="w-20 h-1.5 bg-gradient-sand mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Beneficios exclusivos para quienes confían en nuestro servicio continuo
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10 mb-20">
            <div className="text-center p-10 rounded-3xl bg-white shadow-xl border border-border/20 hover:shadow-2xl transition-all duration-500">
              <div className="w-20 h-20 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Clock className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4">Facturación Mensual</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Sistema de facturación conveniente para tu contabilidad empresarial</p>
            </div>
            
            <div className="text-center p-10 rounded-3xl bg-white shadow-xl border border-border/20 hover:shadow-2xl transition-all duration-500">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4">Servicio Recurrente</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Calidad consistente con limpieza programada regularmente</p>
            </div>
            
            <div className="text-center p-10 rounded-3xl bg-white shadow-xl border border-border/20 hover:shadow-2xl transition-all duration-500">
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-4">Horario Fijo</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Citas semanales confiables que se adaptan a tu rutina</p>
            </div>
          </div>

          {/* Final WhatsApp Button */}
          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-white px-12 py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-xl"
              asChild
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <MessageCircle className="h-6 w-6" />
                Comenzar Hoy
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;