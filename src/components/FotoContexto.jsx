import Icono from "./Icono";
import { IMAGENES } from "@/content/site";

/* Espacio para imágenes con honestidad visual (Brand Book, apartado 11).
   Distingue tres tipos y los rotula siempre:
   - contexto: fotografía de archivo con licencia comercial; no muestra clientes ni eventos de Aldaria.
   - mockup: pantalla recreada, representación visual del producto.
   - captura: captura real de la aplicación.
   Sin `src` en IMAGENES se muestra un espacio reservado claramente marcado; no se simula ninguna foto. */
const ROTULO = {
  contexto: { corto: "Fotografía de contexto", pie: "Fotografía de archivo con licencia comercial. No muestra clientes ni eventos de Aldaria." },
  mockup: { corto: "Representación visual", pie: "Representación visual del producto con datos ficticios." },
  captura: { corto: "Captura real", pie: "Captura real de la aplicación." },
};

export default function FotoContexto({ id, className = "aspect-[4/3]" }) {
  const img = IMAGENES[id];
  if (!img) return null;
  const r = ROTULO[img.tipo];
  return (
    <figure>
      <div className={`relative w-full overflow-hidden rounded-xl border border-petroleo/15 bg-marfil ${className}`}>
        {img.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="reticula-clara flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-petroleo">
            <Icono nombre="Camera" className="h-6 w-6" />
            <p className="text-xs font-semibold uppercase tracking-wider">{r.corto} · pendiente</p>
            <p className="text-xs leading-snug">{img.pide}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed text-carbon">{img.src ? r.pie : `Espacio reservado. ${r.pie}`}</figcaption>
    </figure>
  );
}
