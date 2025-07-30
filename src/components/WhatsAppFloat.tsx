import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppFloat = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        size="lg"
        className="rounded-full h-14 w-14 bg-green-500 hover:bg-green-600 text-white shadow-lg animate-float"
        asChild
      >
        <a
          href="https://wa.me/+34123456789?text=Hola,%20me%20gustaría%20solicitar%20información%20sobre%20sus%20servicios%20de%20limpieza"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </Button>
    </div>
  );
};

export default WhatsAppFloat;