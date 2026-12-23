import { SITE } from "@/content/site";

const RUTAS = ["", "/soluciones", "/organizaciones", "/sectores", "/tecnologia", "/empresa", "/embajadores", "/contacto", "/aviso-legal", "/privacidad", "/cookies"];

export default function sitemap() {
  return RUTAS.map((ruta) => ({
    url: `${SITE.url}${ruta}`,
    lastModified: new Date(),
    changeFrequency: ruta === "" ? "weekly" : "monthly",
    priority: ruta === "" ? 1 : ruta.includes("-") || ruta === "/privacidad" || ruta === "/cookies" ? 0.3 : 0.8,
  }));
}
