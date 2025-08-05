import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PoliticaPrivacidad = () => {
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
          <h1 className="text-4xl font-bold mb-4">Política de Privacidad</h1>
          <p className="text-muted-foreground">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Responsable del tratamiento</h2>
            <div className="bg-muted/50 p-6 rounded-lg">
              <p><strong>Responsable:</strong> Lorena Moll Borrego</p>
              <p><strong>NIF:</strong> 12345678Z</p>
              <p><strong>Dirección:</strong> Carrer des Socors, 15, 07760 Ciutadella de Menorca, Illes Balears, España</p>
              <p><strong>Email:</strong> info@lorenalimpieza.es</p>
              <p><strong>Teléfono:</strong> +34 971 38 24 56</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Datos que recopilamos</h2>
            <h3 className="text-xl font-medium mb-3">Datos de contacto</h3>
            <p>Cuando contacta con nosotros a través de WhatsApp o formularios, recopilamos:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Nombre y apellidos</li>
              <li>Número de teléfono</li>
              <li>Dirección de email (si la proporciona)</li>
              <li>Dirección del servicio solicitado</li>
              <li>Información sobre los servicios requeridos</li>
            </ul>

            <h3 className="text-xl font-medium mb-3 mt-6">Datos de navegación</h3>
            <p>Cuando visita nuestro sitio web, podemos recopilar automáticamente:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Dirección IP</li>
              <li>Tipo de navegador y sistema operativo</li>
              <li>Páginas visitadas y tiempo de navegación</li>
              <li>Fecha y hora de acceso</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Finalidad del tratamiento</h2>
            <p>Los datos personales se utilizan para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Prestación del servicio:</strong> Gestionar las solicitudes de servicios de limpieza</li>
              <li><strong>Comunicación:</strong> Responder a consultas y mantener contacto comercial</li>
              <li><strong>Facturación:</strong> Emitir facturas y gestionar pagos</li>
              <li><strong>Mejora del servicio:</strong> Analizar el uso del sitio web para mejorarlo</li>
              <li><strong>Cumplimiento legal:</strong> Cumplir con obligaciones fiscales y contables</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Base legal</h2>
            <p>El tratamiento de sus datos se basa en:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Ejecución de contrato:</strong> Para la prestación de servicios solicitados</li>
              <li><strong>Interés legítimo:</strong> Para el mantenimiento de la relación comercial</li>
              <li><strong>Consentimiento:</strong> Para el envío de comunicaciones comerciales</li>
              <li><strong>Obligación legal:</strong> Para el cumplimiento de obligaciones fiscales</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Conservación de datos</h2>
            <p>
              Los datos personales se conservarán durante el tiempo necesario para cumplir con la finalidad 
              para la que se recabaron y para determinar las posibles responsabilidades que se pudieran 
              derivar de dicha finalidad y del tratamiento de los datos.
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-4">
              <li><strong>Datos de clientes activos:</strong> Durante la relación comercial</li>
              <li><strong>Datos de facturación:</strong> 6 años (obligación fiscal)</li>
              <li><strong>Datos de navegación:</strong> 2 años máximo</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Sus derechos</h2>
            <p>Como titular de los datos, tiene derecho a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Acceso:</strong> Conocer qué datos tenemos sobre usted</li>
              <li><strong>Rectificación:</strong> Corregir datos inexactos</li>
              <li><strong>Supresión:</strong> Solicitar la eliminación de sus datos</li>
              <li><strong>Limitación:</strong> Restringir el tratamiento de sus datos</li>
              <li><strong>Portabilidad:</strong> Recibir sus datos en formato estructurado</li>
              <li><strong>Oposición:</strong> Oponerse al tratamiento de sus datos</li>
            </ul>
            <p className="mt-4">
              Para ejercer estos derechos, puede contactarnos en: <strong>info@lorenalimpieza.es</strong>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Comunicación de datos a terceros</h2>
            <p>
              No cedemos ni comunicamos sus datos personales a terceros, salvo en los siguientes casos:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Cuando sea necesario para la prestación del servicio contratado</li>
              <li>Cuando exista una obligación legal</li>
              <li>WhatsApp (Meta): Al usar nuestro servicio de WhatsApp para comunicaciones</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Medidas de seguridad</h2>
            <p>
              Hemos adoptado las medidas técnicas y organizativas necesarias para garantizar la seguridad 
              de los datos personales y evitar su alteración, pérdida, tratamiento o acceso no autorizado.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Reclamaciones</h2>
            <p>
              Si considera que el tratamiento de sus datos personales no es correcto, puede dirigir sus 
              reclamaciones a la Agencia Española de Protección de Datos (AEPD) a través de su sitio web: 
              <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                www.aepd.es
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Contacto</h2>
            <p>
              Para cualquier consulta sobre esta política de privacidad:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Email: info@lorenalimpieza.es</li>
              <li>Teléfono: +34 971 38 24 56</li>
              <li>Dirección: Carrer des Socors, 15, 07760 Ciutadella de Menorca</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PoliticaPrivacidad;