import Icono from "./Icono";
import { Isotipo } from "./Logo";
import { VIDEO } from "@/content/site";

/* Hueco preparado para la demostración audiovisual (60-75 s, 16:9, sin voz). Sin vídeo provisional:
   mientras VIDEO.src sea null se muestra un póster informativo. Cuando exista el archivo, basta con
   rellenar VIDEO.src (y VIDEO.poster) en content/site.js. Sin reproducción automática. */
export default function HuecoVideo() {
  return (
    <figure className="mx-auto w-full max-w-4xl">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-champagne/30 bg-petroleo">
        {VIDEO.src ? (
          <video className="h-full w-full object-cover" controls preload="none" playsInline poster={VIDEO.poster || undefined} aria-label="Demostración audiovisual de Aldaria">
            <source src={VIDEO.src} type="video/mp4" />
          </video>
        ) : (
          <div className="reticula flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
            <Isotipo className="h-10 w-10 sm:h-14 sm:w-14" color="#D9C18F" aria-hidden="true" />
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/60 text-champagne sm:h-14 sm:w-14">
              <Icono nombre="Play" className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <p className="font-titulo text-base font-semibold !text-marfil sm:text-xl">Demostración de Aldaria</p>
            <p className="text-xs text-marfil/80 sm:text-sm">Próximamente</p>
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-center text-sm leading-relaxed text-carbon">
        Vídeo de {VIDEO.duracion}, sin voz. Las pantallas serán representaciones visuales del producto y solo mostrarán funcionalidades disponibles.
      </figcaption>
    </figure>
  );
}
