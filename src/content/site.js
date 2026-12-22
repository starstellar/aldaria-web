/* Datos de la empresa en un único sitio. Lo marcado como PENDIENTE no se inventa: hay que completarlo
   antes de publicar, porque aparece en el Aviso legal y en la Política de privacidad. */
export const SITE = {
  nombre: "Aldaria",
  eslogan: "Gestión inteligente de eventos.",
  titular: "Todos los servicios de tu evento. Conectados en una plataforma.",
  dominio: "aldariasolutions.com",
  url: "https://www.aldariasolutions.com",
  emailComercial: "comercial@aldariasolutions.com",
  emailGeneral: "info@aldariasolutions.com",
  idioma: "es-ES",
  /* Datos legales (art. 10 LSSI). */
  legal: {
    razonSocial: "",
    cif: "",
    domicilio: "",
    registroMercantil: "",
  },
  ultimaActualizacionLegal: "diciembre de 2026",
};

export const PENDIENTE = "[Pendiente de completar por Aldaria]";
export const dato = (v) => (v && v.trim() ? v : PENDIENTE);

export const NAVEGACION = [
  { href: "/soluciones", texto: "Soluciones" },
  { href: "/sectores", texto: "Sectores" },
  { href: "/tecnologia", texto: "Tecnología" },
  { href: "/empresa", texto: "Empresa" },
];
