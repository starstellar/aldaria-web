import Icono from "@/components/Icono";
import Reveal from "@/components/Reveal";
import { BandaContacto, CabeceraPagina } from "@/components/Seccion";
import { MENSAJES, SECTORES } from "@/content/modulos";

export const metadata = {
  title: "Sectores: ferias, festivales, eventos corporativos y más",
  description:
    "Aldaria adapta su plataforma a ferias, festivales, eventos corporativos, recintos y espacios de eventos, y fiestas populares.",
  alternates: { canonical: "/sectores" },
};

export default function Sectores() {
  return (
    <>
      <CabeceraPagina
        sobre="Sectores"
        titulo="Una misma plataforma, distintos tipos de evento."
        intro="Aldaria puede estudiarse para eventos de diferentes dimensiones y características. La solución se estudia según las necesidades de cada uno."
      />

      <section className="seccion">
        <div className="contenedor space-y-6">
          {SECTORES.map((s, i) => (
            <Reveal key={s.id} className="scroll-mt-28">
              <article id={s.id} className="grid gap-8 rounded-xl border border-petroleo/10 bg-white p-7 sm:p-10 md:grid-cols-[1fr_1.1fr]">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-petroleo text-champagne">
                    <Icono nombre={s.icono} className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold">{s.nombre}</h2>
                  <p className="mt-3 leading-relaxed">{s.texto}</p>
                </div>
                <div>
                  <p className="sobre text-[#5B6F63]">Lo que suelen necesitar</p>
                  <ul className="mt-4 space-y-3">
                    {s.necesidades.map((n) => (
                      <li key={n} className="flex items-start gap-3 border-b border-petroleo/10 pb-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-petroleo text-champagne">
                          <Icono nombre="Check" className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <BandaContacto titulo="Cuéntanos qué evento organizas." texto={`${MENSAJES.tamanoEvento} Tanto si gestionas un evento pequeño como si participas en la organización de una gran celebración, estudiaremos tu caso.`} boton="Cuéntanos qué evento organizas" />
    </>
  );
}
