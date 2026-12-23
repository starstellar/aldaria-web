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
      {/* PENDIENTE (revisión jurídica): confirmar los contratos de encargado del tratamiento con Vercel y Resend,
          el plazo concreto de conservación y la ubicación de los servidores antes de publicar. */}
      <Bloque titulo="2. Qué datos tratamos, para qué y a quién llegan">
        <p>Tratamos los datos que nos facilitas en el formulario de contacto: nombre, correo electrónico, empresa u organización (obligatoria en las consultas comerciales), teléfono (opcional), tipo de evento (opcional) y el contenido de tu mensaje. Según el canal que elijas:</p>
        <ul>
          <li><strong>Comercial.</strong> Finalidad: atender solicitudes de demostración o presentación y mantener la conversación comercial que resulte. Llega a <a href={`mailto:${SITE.emailComercial}`}>{SITE.emailComercial}</a>.</li>
          <li><strong>General.</strong> Finalidad: responder consultas de información y otras cuestiones. Llega a <a href={`mailto:${SITE.emailGeneral}`}>{SITE.emailGeneral}</a>.</li>
          <li><strong>Embajador o colaborador.</strong> Finalidad: valorar tu interés en colaborar con Aldaria y responderte. Además de los datos anteriores, tratamos lo que nos cuentes en «¿Quién eres?» y «¿Cómo te gustaría colaborar?». De momento, estas solicitudes llegan a <a href={`mailto:${SITE.emailGeneral}`}>{SITE.emailGeneral}</a> con un asunto identificativo propio («Solicitud de embajador»).</li>
        </ul>
        <p>Enviar una solicitud de embajador no supone el alta en ningún programa de afiliación ni crea por sí mismo una relación laboral o mercantil con Aldaria. Cualquier colaboración requeriría un acuerdo posterior.</p>
        <p>No elaboramos perfiles ni tomamos decisiones automatizadas. Para limitar los abusos, la dirección IP desde la que se envía el formulario se conserva temporalmente en la memoria del servidor (hasta una hora) para contar los envíos, y no se guarda en una base de datos.</p>
      </Bloque>
      <Bloque titulo="3. Base jurídica">
        <p>Tu consentimiento (art. 6.1.a RGPD), que prestas al marcar la casilla del formulario, y, en su caso, la aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD). Puedes retirar el consentimiento en cualquier momento sin que ello afecte a lo tratado antes.</p>
      </Bloque>
      <Bloque titulo="4. Destinatarios y encargados del tratamiento">
        <p>Para prestarnos sus servicios acceden a los datos, como encargados del tratamiento, los siguientes proveedores:</p>
        <ul>
          <li><strong>Resend</strong>, para el envío del correo electrónico con tu solicitud.</li>
          <li><strong>Vercel</strong>, para el alojamiento del sitio web y de su servicio de formulario.</li>
        </ul>
        <p>No cedemos tus datos a otros terceros salvo obligación legal. Si alguno de estos proveedores trata datos fuera del Espacio Económico Europeo, la transferencia se amparará en las garantías previstas en el RGPD (por ejemplo, cláusulas contractuales tipo o decisión de adecuación).</p>
      </Bloque>
      <Bloque titulo="5. Plazo de conservación">
        <p>Conservaremos tus datos mientras se gestione tu solicitud y, después, durante el plazo necesario para atender posibles responsabilidades legales. Si no se inicia una relación comercial o de colaboración, se suprimirán pasado un tiempo razonable.</p>
      </Bloque>
      <Bloque titulo="6. Tus derechos">
        <p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a <a href={`mailto:${SITE.emailGeneral}`}>{SITE.emailGeneral}</a>, indicando el derecho que ejercitas y acreditando tu identidad.</p>
        <p>Si consideras que no hemos tratado tus datos correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD, <a href="https://www.aepd.es" rel="noopener noreferrer">www.aepd.es</a>).</p>
      </Bloque>
      <Bloque titulo="7. Confidencialidad y menores">
        <p>Aldaria tratará tus datos de forma confidencial y adoptará las medidas que exija la normativa de protección de datos. Este sitio está dirigido a profesionales y empresas, no a menores de edad.</p>
      </Bloque>
    </PaginaLegal>
  );
}
