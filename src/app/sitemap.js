import { SITE } from "@/content/site";

const RUTAS = ["", "/empresa", "/soluciones", "/sectores", "/organizaciones", "/solicitar-demostracion", "/aviso-legal", "/privacidad", "/cookies"];

export default function sitemap() {
  return RUTAS.map((ruta) => ({
    url: `${SITE.url}${ruta}`,
    lastModified: new Date(),
    changeFrequency: ruta === "" ? "weekly" : "monthly",
    priority: ruta === "" ? 1 : ["/aviso-legal", "/privacidad", "/cookies"].includes(ruta) ? 0.3 : 0.8,
  }));
}
