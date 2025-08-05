import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Cookie } from "lucide-react";
import { Link } from "react-router-dom";

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShowBanner(false);
  };

  const declineCookies = () => {
    localStorage.setItem("cookie-consent", "declined");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-lg z-50 animate-fade-in">
      <div className="max-w-6xl mx-auto p-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <Cookie className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium mb-1">Este sitio web utiliza cookies</p>
              <p className="text-muted-foreground">
                Utilizamos cookies para mejorar su experiencia de navegación y analizar el tráfico del sitio. 
                Al hacer clic en "Aceptar", acepta el uso de cookies según nuestra{" "}
                <Link to="/politica-cookies" className="text-primary hover:underline">
                  Política de Cookies
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={declineCookies}
              className="whitespace-nowrap"
            >
              Rechazar
            </Button>
            <Button 
              size="sm" 
              onClick={acceptCookies}
              className="whitespace-nowrap"
            >
              Aceptar
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={declineCookies}
              className="p-2"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;