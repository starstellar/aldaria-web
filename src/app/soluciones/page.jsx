import Link from "next/link";
import { LeyendaEstados } from "@/components/EstadoBadge";
import Reveal from "@/components/Reveal";
import { BandaContacto, CabeceraPagina } from "@/components/Seccion";
import SeccionTecnologia from "@/components/SeccionTecnologia";
import TarjetaModulo from "@/components/TarjetaModulo";
import { MODULOS } from "@/content/modulos";

export const metadata = {
  title: "Soluciones para la gestión de eventos",
  description:
    "Gestión, restauración, accesos, pagos, mapas y comunicación: las seis áreas de Aldaria para gestionar ferias, festivales y eventos desde una única plataforma, con el estado de cada funcionalidad y su tecnología.",
  alternates: { canonical: "/soluciones" },
};

export default function Soluciones() {
  return (
    <>
      <CabeceraPagina
        sobre="Soluciones"
        titulo="Seis áreas de un evento. Un único ecosistema."
        intro="Cada solución resuelve un problema concreto de la operativa de un evento. Todas forman parte de un mismo ecosistema."
      />

      <section className="seccion">
        <div className="contenedor">
          <nav aria-label="Soluciones" className="mb-10 flex flex-wrap gap-2">
            {MODULOS.map((m) => (
              <Link key={m.id} href={`#${m.id}`} className="rounded-full border border-petroleo/25 px-4 py-2 text-sm font-medium text-petroleo transition hover:border-petroleo hover:bg-petroleo hover:text-marfil">
                {m.nombre}
              </Link>
            ))}
            <Link href="#tecnologia" className="rounded-full border border-champagne bg-champagne/25 px-4 py-2 text-sm font-medium text-petroleo transition hover:bg-champagne/50">
              Tecnología
            </Link>
          </nav>

          <div className="grid gap-6 lg:grid-cols-2">
            {MODULOS.map((m, i) => (
              <Reveal key={m.id} retraso={(i % 2) * 100} className="scroll-mt-28" >
                <TarjetaModulo modulo={m} completa />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-lg border border-petroleo/10 bg-white p-6">
            <h2 className="text-lg font-semibold">Cómo leer el estado de cada funcionalidad</h2>
            <p className="mt-2 text-[15px] leading-relaxed">
              Distinguimos entre lo que ya está disponible, lo que estamos construyendo y lo que forma parte de la hoja de ruta, para que puedas valorar Aldaria con información clara.
            </p>
            <div className="mt-4">
              <LeyendaEstados />
            </div>
          </div>
        </div>
      </section>

      <SeccionTecnologia />

      <BandaContacto titulo="Digitaliza la gestión de tu evento." />
    </>
  );
}
