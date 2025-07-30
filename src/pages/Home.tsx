import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const HomePage = () => {
  const whatsappUrl = "https://wa.me/+34123456789?text=Hello%20Lorena,%20I%20need%20professional%20cleaning%20services.%20Could%20you%20please%20provide%20more%20information?";

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="text-center py-16 px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Lorena Moll Borrego
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8">
          Cleaning & Maintenance in Ciutadella de Menorca and surrounding areas
        </p>
        
        {/* Subtitle */}
        <p className="text-lg text-muted-foreground mb-12">
          Offices • Communities • Private Homes
        </p>

        {/* Main Call-to-Action */}
        <div className="bg-muted/30 rounded-lg p-8 mb-16">
          <p className="text-lg mb-2">🔹 Need professional cleaning?</p>
          <p className="text-lg mb-6">👉 Send me a message directly on WhatsApp:</p>
          <Button 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-6 mb-4"
            asChild
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-6 w-6" />
              Send a WhatsApp Message
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">(Click and let's talk!)</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-center mb-8">Services</h2>
        <div className="space-y-4 mb-12">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
            <p className="text-lg">Office and business cleaning</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
            <p className="text-lg">Community maintenance (stairwells, common areas)</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
            <p className="text-lg">Regular or holiday home cleaning</p>
          </div>
        </div>

        {/* WhatsApp Button */}
        <div className="text-center mb-16">
          <Button 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white"
            asChild
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Contact via WhatsApp
            </a>
          </Button>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 max-w-4xl mx-auto bg-muted/20">
        <h2 className="text-2xl font-semibold text-center mb-8">Benefits for Regular Customers</h2>
        <div className="space-y-4 mb-12">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-secondary rounded-full mt-3 flex-shrink-0"></div>
            <p className="text-lg">Monthly invoicing</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-secondary rounded-full mt-3 flex-shrink-0"></div>
            <p className="text-lg">Recurring service</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-secondary rounded-full mt-3 flex-shrink-0"></div>
            <p className="text-lg">Fixed weekly schedule</p>
          </div>
        </div>

        {/* WhatsApp Button */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white"
            asChild
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Get Started Today
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 text-center">
        <p className="text-muted-foreground">
          Professional and trustworthy service in Ciutadella de Menorca and nearby areas.
        </p>
      </footer>
    </div>
  );
};

export default HomePage;