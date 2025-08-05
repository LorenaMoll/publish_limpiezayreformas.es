import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PoliticaCookies = () => {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio
            </Link>
          </Button>
          <h1 className="text-4xl font-bold mb-4">Política de Cookies</h1>
          <p className="text-muted-foreground">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. ¿Qué son las cookies?</h2>
            <p>
              Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando visita 
              un sitio web. Las cookies nos permiten recordar sus preferencias y mejorar su experiencia 
              de navegación.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. ¿Qué cookies utilizamos?</h2>
            
            <h3 className="text-xl font-medium mb-3">Cookies esenciales</h3>
            <div className="bg-muted/50 p-4 rounded-lg mb-6">
              <p><strong>Propósito:</strong> Necesarias para el funcionamiento básico del sitio web</p>
              <p><strong>Duración:</strong> Sesión</p>
              <p><strong>Tipo:</strong> Propias</p>
              <p><strong>Información almacenada:</strong> Preferencias de cookies, sesión de navegación</p>
            </div>

            <h3 className="text-xl font-medium mb-3">Cookies de preferencias</h3>
            <div className="bg-muted/50 p-4 rounded-lg mb-6">
              <p><strong>Propósito:</strong> Recordar sus preferencias de idioma y configuración</p>
              <p><strong>Duración:</strong> 1 año</p>
              <p><strong>Tipo:</strong> Propias</p>
              <p><strong>Información almacenada:</strong> Idioma preferido, configuración de accesibilidad</p>
            </div>

            <h3 className="text-xl font-medium mb-3">Cookies analíticas (opcionales)</h3>
            <div className="bg-muted/50 p-4 rounded-lg mb-6">
              <p><strong>Propósito:</strong> Analizar el uso del sitio web para mejorarlo</p>
              <p><strong>Duración:</strong> 2 años</p>
              <p><strong>Tipo:</strong> Terceros (Google Analytics, si está activado)</p>
              <p><strong>Información almacenada:</strong> Páginas visitadas, tiempo de navegación, ubicación aproximada</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Base legal para el uso de cookies</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Cookies esenciales:</strong> Interés legítimo para el funcionamiento del sitio web</li>
              <li><strong>Cookies de preferencias:</strong> Consentimiento del usuario</li>
              <li><strong>Cookies analíticas:</strong> Consentimiento del usuario</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. ¿Cómo gestionar las cookies?</h2>
            
            <h3 className="text-xl font-medium mb-3">En nuestro sitio web</h3>
            <p>
              Puede cambiar sus preferencias de cookies en cualquier momento haciendo clic en el banner 
              de cookies que aparece en la parte inferior de la página.
            </p>

            <h3 className="text-xl font-medium mb-3 mt-6">En su navegador</h3>
            <p>También puede gestionar las cookies directamente desde su navegador:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Chrome:</strong> Configuración &gt; Privacidad y seguridad &gt; Cookies</li>
              <li><strong>Firefox:</strong> Opciones &gt; Privacidad y seguridad &gt; Cookies</li>
              <li><strong>Safari:</strong> Preferencias &gt; Privacidad &gt; Cookies</li>
              <li><strong>Edge:</strong> Configuración &gt; Privacidad &gt; Cookies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Cookies de terceros</h2>
            
            <h3 className="text-xl font-medium mb-3">WhatsApp (Meta)</h3>
            <p>
              Al usar nuestro servicio de WhatsApp, se pueden establecer cookies de Meta/Facebook. 
              Consulte la política de privacidad de Meta para más información:
            </p>
            <a 
              href="https://www.facebook.com/privacy/policy/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Política de privacidad de Meta
            </a>

            <h3 className="text-xl font-medium mb-3 mt-6">Google Analytics (si está activado)</h3>
            <p>
              Si ha dado su consentimiento, utilizamos Google Analytics para analizar el tráfico del sitio web. 
              Consulte la política de privacidad de Google:
            </p>
            <a 
              href="https://policies.google.com/privacy" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Política de privacidad de Google
            </a>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Actualización de esta política</h2>
            <p>
              Esta política de cookies puede actualizarse periódicamente. Le recomendamos revisarla 
              regularmente para estar informado sobre cómo utilizamos las cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Contacto</h2>
            <p>
              Si tiene preguntas sobre nuestra política de cookies:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Email: info@lorenalimpieza.es</li>
              <li>Teléfono: +34 971 38 24 56</li>
              <li>Dirección: Carrer des Socors, 15, 07760 Ciutadella de Menorca</li>
            </ul>
          </section>

          <section className="bg-blue-50 dark:bg-blue-950/30 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Gestión de cookies</h2>
            <p className="mb-4">
              Puede cambiar sus preferencias de cookies en cualquier momento:
            </p>
            <Button 
              onClick={() => {
                localStorage.removeItem("cookie-consent");
                window.location.reload();
              }}
              className="bg-primary hover:bg-primary/90"
            >
              Configurar cookies
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PoliticaCookies;