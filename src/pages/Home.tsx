import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const HomePage = () => {
  const whatsappUrl = "https://wa.me/+34123456789?text=Hola%20Lorena,%20necesito%20servicios%20de%20limpieza%20profesional.%20¿Podrías%20proporcionarme%20más%20información?";

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="text-center py-16 px-4">
        <h1 className="text-4xl md:text-5xl font-light text-foreground mb-4">
          Lorena Moll Borrego
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Cleaning and maintenance in Ciutadella de Menorca and nearby areas
        </p>
        
        {/* Subheading */}
        <div className="text-sm text-muted-foreground font-medium tracking-wider">
          Offices • Communities • Private homes
        </div>
      </header>

      {/* Main CTA Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-2xl font-medium text-foreground mb-4">
            Need professional cleaning?
          </h2>
          <p className="text-muted-foreground mb-8">
            Message me directly on WhatsApp:
          </p>
          
          <Button 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white mb-4 w-full"
            asChild
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3"
            >
              <MessageCircle className="h-5 w-5" />
              Send WhatsApp Message
            </a>
          </Button>
          
          <p className="text-sm text-muted-foreground italic">
            (Click and let's talk!)
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-xl font-medium text-foreground mb-8 text-center">
            Services
          </h3>
          
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              Office and business cleaning
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              Community maintenance
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
              Regular or vacation home cleaning
            </li>
          </ul>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-xl font-medium text-foreground mb-8 text-center">
            Benefits for regular clients
          </h3>
          
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0"></span>
              Monthly invoicing
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0"></span>
              Recurring service
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0"></span>
              Fixed weekly booking
            </li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 text-center">
        <p className="text-sm text-muted-foreground">
          Professional and trustworthy service in Ciutadella de Menorca and surrounding areas.
        </p>
      </footer>
    </div>
  );
};

export default HomePage;