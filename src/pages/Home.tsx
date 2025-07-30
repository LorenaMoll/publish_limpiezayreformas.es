import { MessageCircle, Sparkles, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const HomePage = () => {
  const whatsappUrl = "https://wa.me/+34123456789?text=Hello%20Lorena,%20I%20need%20professional%20cleaning%20services.%20Could%20you%20please%20provide%20more%20information?";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="text-center py-20 px-4 max-w-5xl mx-auto animate-fade-in">
        <div className="mb-8">
          <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
            Lorena Moll Borrego
          </h1>
          <div className="w-24 h-1 bg-gradient-turquoise mx-auto mb-8 rounded-full"></div>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-light">
            Cleaning & Maintenance in Ciutadella de Menorca
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            and surrounding areas
          </p>
        </div>
        
        {/* Subtitle */}
        <div className="flex flex-wrap justify-center gap-4 text-lg font-medium text-primary mb-16">
          <span className="bg-primary/10 px-4 py-2 rounded-full">Offices</span>
          <span className="bg-primary/10 px-4 py-2 rounded-full">Communities</span>
          <span className="bg-primary/10 px-4 py-2 rounded-full">Private Homes</span>
        </div>

        {/* Main Call-to-Action */}
        <div className="bg-gradient-sand rounded-2xl p-10 mb-20 shadow-lg border border-sand/20">
          <Sparkles className="h-8 w-8 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-4">Need professional cleaning?</h2>
          <p className="text-lg mb-8 text-muted-foreground">
            Send me a message directly on WhatsApp and let's discuss your needs
          </p>
          <Button 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white text-lg px-10 py-6 mb-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-float"
            asChild
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <MessageCircle className="h-6 w-6" />
              Send WhatsApp Message
            </a>
          </Button>
          <p className="text-sm text-muted-foreground italic">Click and let's talk!</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Services</h2>
          <div className="w-16 h-1 bg-gradient-turquoise mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Office & Business</h3>
            <p className="text-muted-foreground">Professional cleaning for workspaces and commercial areas</p>
          </div>
          
          <div className="text-center p-8 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Community Areas</h3>
            <p className="text-muted-foreground">Stairwells, common areas, and building maintenance</p>
          </div>
          
          <div className="text-center p-8 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Private Homes</h3>
            <p className="text-muted-foreground">Regular or one-time residential cleaning services</p>
          </div>
        </div>

        {/* WhatsApp Button */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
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
      <section className="py-20 px-4 bg-gradient-turquoise/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Benefits for Regular Customers</h2>
            <div className="w-16 h-1 bg-gradient-sand mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 rounded-2xl bg-white border border-border/30 shadow-md">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Monthly Invoicing</h3>
              <p className="text-muted-foreground">Convenient billing system for your business accounting</p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-white border border-border/30 shadow-md">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Recurring Service</h3>
              <p className="text-muted-foreground">Consistent quality with scheduled regular cleaning</p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-white border border-border/30 shadow-md">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fixed Schedule</h3>
              <p className="text-muted-foreground">Reliable weekly appointments that fit your routine</p>
            </div>
          </div>

          {/* WhatsApp Button */}
          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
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
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 text-center bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg font-medium text-foreground mb-2">
            Professional and trustworthy service
          </p>
          <p className="text-muted-foreground">
            in Ciutadella de Menorca and nearby areas
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;