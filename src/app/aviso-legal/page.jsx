import { Bloque, PaginaLegal } from "@/components/Legal";
import { SITE, dato } from "@/content/site";

export const metadata = {
  title: "Aviso legal",
  description: "Aviso legal e información del titular del sitio web de Aldaria.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegal() {
  const l = SITE.legal;
  return (
    <PaginaLegal titulo="Aviso legal" intro="Información general del titular de este sitio web, conforme a la Ley 34/2002 de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE).">
      <Bloque titulo="1. Titular del sitio web">
        <ul>
          <li>Denominación social: {dato(l.razonSocial)}</li>
          <li>NIF/CIF: {dato(l.cif)}</li>
          <li>Domicilio social: {dato(l.domicilio)}</li>
          <li>Datos registrales: {dato(l.registroMercantil)}</li>
          <li>Dominio: {SITE.dominio}</li>
          <li>Correo electrónico: <a href={`mailto:${SITE.emailGeneral}`}>{SITE.emailGeneral}</a></li>
        </ul>
      </Bloque>
      <Bloque titulo="2. Objeto">
        <p>Este sitio web presenta a Aldaria, su plataforma tecnológica para la gestión de ferias y eventos y los servicios asociados, y permite contactar con la empresa.</p>
      </Bloque>
      <Bloque titulo="3. Condiciones de uso">
        <p>El acceso al sitio es gratuito. La persona usuaria se compromete a hacer un uso lícito del sitio y de sus contenidos, sin dañar el sitio ni a terceros, y a no introducir contenidos ilícitos a través de los formularios.</p>
      </Bloque>
      <Bloque titulo="4. Estado de las funcionalidades">
        <p>La información sobre la plataforma tiene carácter informativo. Las funcionalidades se identifican como disponibles, en desarrollo o previstas; las dos últimas pueden cambiar o no llegar a ofrecerse. Nada de lo publicado constituye una oferta vinculante ni una tarifa definitiva.</p>
      </Bloque>
      <Bloque titulo="5. Propiedad intelectual e industrial">
        <p>La marca, el logotipo, los textos, los diseños y el código de este sitio son titularidad de Aldaria o de sus licenciantes. Queda prohibida su reproducción, distribución o transformación sin autorización expresa, salvo lo permitido por la ley.</p>
      </Bloque>
      <Bloque titulo="6. Responsabilidad">
        <p>Aldaria procura que la información sea exacta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad ininterrumpida del sitio. No se hace responsable de los enlaces a sitios de terceros ni de su contenido.</p>
      </Bloque>
      <Bloque titulo="7. Legislación y jurisdicción">
        <p>Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someterán a los juzgados y tribunales que resulten competentes conforme a la normativa vigente.</p>
      </Bloque>
    </PaginaLegal>
  );
}
