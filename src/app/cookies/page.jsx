import { Bloque, PaginaLegal } from "@/components/Legal";
import { SITE } from "@/content/site";

export const metadata = {
  title: "Política de cookies",
  description: "Información sobre el uso de cookies y tecnologías similares en el sitio web de Aldaria.",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  return (
    <PaginaLegal titulo="Política de cookies" intro="Información sobre el uso de cookies y tecnologías similares en este sitio, conforme al art. 22.2 de la LSSI-CE y al RGPD.">
      <Bloque titulo="1. Qué son las cookies">
        <p>Las cookies son pequeños archivos que un sitio web guarda en tu dispositivo para recordar información. Otras tecnologías similares, como el almacenamiento local, cumplen funciones parecidas.</p>
      </Bloque>
      <Bloque titulo="2. Qué usamos en este sitio">
        <p>Este sitio no utiliza cookies de analítica, publicitarias ni de seguimiento, y no instala cookies de terceros. Por eso no muestra un banner de consentimiento.</p>
        <p>Las tipografías se sirven desde nuestro propio dominio, sin cargar recursos de proveedores externos de fuentes.</p>
      </Bloque>
      <Bloque titulo="3. Cambios">
        <p>Si en el futuro añadimos analítica u otras herramientas que requieran consentimiento, actualizaremos esta política y solicitaremos tu consentimiento previo mediante un panel de configuración, antes de instalar ninguna cookie no necesaria.</p>
      </Bloque>
      <Bloque titulo="4. Cómo gestionar las cookies en tu navegador">
        <p>Puedes consultar, bloquear o eliminar cookies desde la configuración de tu navegador. Para dudas, escríbenos a <a href={`mailto:${SITE.emailGeneral}`}>{SITE.emailGeneral}</a>.</p>
      </Bloque>
    </PaginaLegal>
  );
}
