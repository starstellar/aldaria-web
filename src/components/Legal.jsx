import { CabeceraPagina } from "./Seccion";
import { SITE } from "@/content/site";

export function PaginaLegal({ titulo, intro, children }) {
  return (
    <>
      <CabeceraPagina sobre="Información legal" titulo={titulo} intro={intro} />
      <section className="seccion">
        <div className="contenedor max-w-3xl space-y-10 leading-relaxed [&_a]:font-semibold [&_a]:text-petroleo [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:mt-2 [&_p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
          <p className="border-t border-petroleo/15 pt-6 text-sm">Última actualización: {SITE.ultimaActualizacionLegal}.</p>
        </div>
      </section>
    </>
  );
}

export const Bloque = ({ titulo, children }) => (
  <div>
    <h2>{titulo}</h2>
    {children}
  </div>
);
