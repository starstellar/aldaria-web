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
  /* Embajadores: DECISIÓN VIGENTE = se reciben en emailGeneral (info@) con asunto propio
     «[Web] Solicitud de embajador de …». Se deja vacío a propósito: no existe un buzón específico. */
  emailEmbajadores: "",
  idioma: "es-ES",
  /* Datos legales (art. 10 LSSI). ⚠ PENDIENTE DE RELLENAR ANTES DE PUBLICAR: razonSocial, cif, domicilio y
     registroMercantil. Aparecen en el Aviso legal y en la Política de privacidad (hoy muestran
     «[Pendiente de completar por Aldaria]»). No inventar ni copiar datos de otra entidad. */
  legal: {
    razonSocial: "",
    cif: "",
    domicilio: "",
    registroMercantil: "",
  },
  ultimaActualizacionLegal: "diciembre de 2026",
};

/* Demostración audiovisual (Brand Book, apartado 12). Mientras `src` sea null se muestra el hueco preparado, sin vídeo provisional. */
export const VIDEO = { src: null, poster: null, duracion: "60-75 segundos" };

export const PENDIENTE = "[Pendiente de completar por Aldaria]";
export const dato = (v) => (v && v.trim() ? v : PENDIENTE);

/* Imágenes. Mientras `src` sea null se muestra un espacio reservado claramente marcado.
   tipo: "contexto" (fotografía de archivo con licencia comercial), "mockup" (pantalla recreada) o "captura" (captura real).
   `pide` es una nota interna (no se muestra) sobre qué imagen falta.
   No poner aquí fotografías sin licencia comercial verificada ni imágenes de clientes o eventos reales ajenos a Aldaria. */
export const IMAGENES = {
  inicioContexto: { tipo: "contexto", src: null, alt: "", pide: "Personas en una feria o evento, natural y bien iluminada" },
  inicioMockup: { tipo: "mockup", src: null, alt: "", pide: "Pantalla recreada de la aplicación con datos ficticios" },
  organizaciones: { tipo: "contexto", src: null, alt: "", pide: "Equipo organizador coordinando un evento" },
  embajadores: { tipo: "contexto", src: null, alt: "", pide: "Personas conversando en un encuentro profesional" },
};

export const NAVEGACION = [
  { href: "/empresa", texto: "Empresa" },
  { href: "/soluciones", texto: "Soluciones" },
  { href: "/sectores", texto: "Sectores" },
  { href: "/organizaciones", texto: "Organizaciones y embajadores" },
];

/* Ruta única de contacto y solicitud de demostración. Las rutas antiguas redirigen aquí (next.config.mjs). */
export const RUTA_DEMO = "/solicitar-demostracion";
