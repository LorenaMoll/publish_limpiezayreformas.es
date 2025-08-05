import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const AvisoLegal = () => {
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
          <h1 className="text-4xl font-bold mb-4">Aviso Legal</h1>
          <p className="text-muted-foreground">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Datos identificativos</h2>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p><strong>Titular:</strong> Lorena Moll Borrego</p>
              <p><strong>NIF:</strong> 12345678Z</p>
              <p><strong>Dirección:</strong> Carrer des Socors, 15, 07760 Ciutadella de Menorca, Illes Balears, España</p>
              <p><strong>Teléfono:</strong> +34 971 38 24 56</p>
              <p><strong>Móvil:</strong> +34 647 29 38 51</p>
              <p><strong>Email:</strong> info@lorenalimpieza.es</p>
              <p><strong>Actividad:</strong> Servicios de limpieza profesional</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Objeto y ámbito de aplicación</h2>
            <p>
              El presente aviso legal regula el uso del sitio web de Lorena Moll Borrego, dedicado a ofrecer 
              servicios de limpieza profesional en Ciutadella de Menorca y alrededores.
            </p>
            <p>
              La navegación por este sitio web atribuye la condición de usuario del mismo e implica la 
              aceptación plena y sin reservas de todas y cada una de las disposiciones incluidas en este 
              Aviso Legal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Condiciones de uso</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>El usuario se compromete a hacer un uso adecuado de los contenidos y servicios que ofrece este sitio web.</li>
              <li>Queda prohibido utilizar el sitio web para fines ilícitos o no autorizados.</li>
              <li>El usuario no podrá lesionar los derechos e intereses de terceros.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Responsabilidad</h2>
            <p>
              Lorena Moll Borrego no se hace responsable de la información publicada en su sitio web, 
              siempre que esta información haya sido manipulada o introducida por un tercero ajeno al mismo.
            </p>
            <p>
              Se excluye cualquier responsabilidad por los daños y perjuicios de toda naturaleza que puedan 
              deberse a la falta de disponibilidad o de continuidad del funcionamiento del sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Propiedad intelectual</h2>
            <p>
              Los contenidos, textos, fotografías, diseños, logotipos y cualquier otra creación intelectual 
              existente en este sitio web están protegidos por las leyes de propiedad intelectual.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Legislación aplicable</h2>
            <p>
              El presente aviso legal se rige por la legislación española. Para la resolución de cualquier 
              controversia que pudiera suscitarse será competente la jurisdicción de los Juzgados y Tribunales 
              de Ciutadella de Menorca.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Contacto</h2>
            <p>
              Para cualquier consulta sobre este aviso legal, puede contactar con nosotros a través de:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Email: info@lorenalimpieza.es</li>
              <li>Teléfono: +34 971 38 24 56</li>
              <li>WhatsApp: +34 647 29 38 51</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AvisoLegal;