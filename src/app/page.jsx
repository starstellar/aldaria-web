import { Bloque, PaginaLegal } from "@/components/Legal";
import { SITE, dato } from "@/content/site";

export const metadata = {
  title: "Política de privacidad",
  description: "Cómo trata Aldaria los datos personales recogidos a través de su sitio web, conforme al RGPD.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  const l = SITE.legal;
  return (
    <PaginaLegal titulo="Política de privacidad" intro="Cómo tratamos los datos personales que nos facilitas a través de este sitio web, conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).">
      <Bloque titulo="1. Responsable del tratamiento">
        <ul>
          <li>Responsable: {dato(l.razonSocial)}</li>
          <li>NIF/CIF: {dato(l.cif)}</li>
          <li>Domicilio: {dato(l.domicilio)}</li>
          <li>Contacto en materia de privacidad: <a href={`mailto:${SITE.emailGeneral}`}>{SITE.emailGeneral}</a></li>
        </ul>
      </Bloque>
      <Bloque titulo="2. Qué datos tratamos y para qué">
        <p>Cuando completas el formulario de contacto tratamos los datos que nos facilitas: nombre, empresa u organización, correo electrónico, teléfono (opcional), tipo de evento (opcional) y el contenido de tu mensaje.</p>
        <p>La finalidad es atender tu consulta o solicitud de demostración y mantener la conversación comercial que resulte de ella. No elaboramos perfiles ni tomamos decisiones automatizadas.</p>
      </Bloque>
      <Bloque titulo="3. Base jurídica">
        <p>Tu consentimiento (art. 6.1.a RGPD), que prestas al marcar la casilla del formulario, y, en su caso, la aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD). Puedes retirar el consentimiento en cualquier momento sin que ello afecte a lo tratado antes.</p>
      </Bloque>
      <Bloque titulo="4. Destinatarios">
        <p>Tus datos se envían a nuestro correo comercial o general, según el tipo de consulta que elijas. Pueden acceder a ellos proveedores que nos prestan servicios (alojamiento web y envío de correo electrónico) como encargados del tratamiento, bajo contrato. No cedemos tus datos a otros terceros salvo obligación legal.</p>
        <p>Si algún proveedor estuviera ubicado fuera del Espacio Económico Europeo, la transferencia se amparará en las garantías previstas en el RGPD (por ejemplo, cláusulas contractuales tipo o decisión de adecuación).</p>
      </Bloque>
      <Bloque titulo="5. Plazo de conservación">
        <p>Conservaremos tus datos mientras se gestione tu solicitud y, después, durante el plazo necesario para atender posibles responsabilidades legales. Si no se inicia una relación comercial, se suprimirán pasado un tiempo razonable.</p>
      </Bloque>
      <Bloque titulo="6. Tus derechos">
        <p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a <a href={`mailto:${SITE.emailGeneral}`}>{SITE.emailGeneral}</a>, indicando el derecho que ejercitas y acreditando tu identidad.</p>
        <p>Si consideras que no hemos tratado tus datos correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener noreferrer">www.aepd.es</a>).</p>
      </Bloque>
      <Bloque titulo="7. Seguridad y menores">
        <p>Aplicamos medidas técnicas y organizativas razonables para proteger tus datos. Este sitio está dirigido a profesionales y empresas, no a menores de edad.</p>
      </Bloque>
    </PaginaLegal>
  );
}
