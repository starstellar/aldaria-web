import Link from "next/link";
import Boton from "@/components/Boton";
import FotoContexto from "@/components/FotoContexto";
import Icono from "@/components/Icono";
import Reveal from "@/components/Reveal";
import { BandaContacto, CabeceraPagina, Encabezado } from "@/components/Seccion";
import { MENSAJES, MODULOS } from "@/content/modulos";

export const metadata = {
  title: "Aldaria para organizaciones y entidades gestoras de eventos",
  description:
    "Ayuntamientos, entidades organizadoras y gestores de recintos: Aldaria conecta los servicios, equipos y operaciones de un evento en un único entorno digital.",
  alternates: { canonical: "/organizaciones" },
};

const BENEFICIOS = [
  ["Visión global del evento", "Facilitar una visión centralizada de las diferentes áreas que participan en la operativa.", "LayoutDashboard"],
  ["Coordinación de servicios", "Conectar restauración, accesos, gestión, pagos, mapas y comunicación.", "Building2"],
  ["Información centralizada", "Reducir la dispersión de información entre herramientas y canales independientes.", "ClipboardList"],
  ["Control operativo", "Facilitar la supervisión y el seguimiento de las operaciones.", "ScanLine"],
  ["Adaptabilidad", "Estudiar la implantación de Aldaria de acuerdo con las características y necesidades de cada evento.", "Users"],
];

const NECESIDADES = [
  "Visión global de la actividad",
  "Coordinación de servicios",
  "Información centralizada",
  "Control operativo",
  "Seguimiento de entradas y salidas mediante QR",
  "Herramientas para facilitar la gestión del evento",
];

export default function Organizaciones() {
  return (
    <>
      <CabeceraPagina
        sobre="Organizaciones"
        titulo="Una nueva forma de gestionar eventos."
        intro="Aldaria conecta los servicios, equipos y operaciones de un evento en un único entorno digital, facilitando la coordinación, el seguimiento de la actividad y la gestión operativa."
      />
      <section className="bg-petroleo pb-10 sm:pb-14">
        <div className="contenedor">
          <Boton href="/contacto?tipo=comercial" variante="dorado" flecha>
            Estudia cómo implantar Aldaria en tu próximo evento
          </Boton>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Encabezado
              sobre="Para quién"
              titulo="Pensada para quienes organizan y gestionan"
              intro="Ayuntamientos, entidades organizadoras, gestores de recintos y responsables de eventos."
            />
            <Reveal>
              <ul className="mt-8 space-y-3">
                {NECESIDADES.map((n) => (
                  <li key={n} className="flex items-start gap-3 border-b border-petroleo/10 pb-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-petroleo text-champagne">
                      <Icono nombre="Check" className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {n}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <FotoContexto id="organizaciones" />
        </div>
      </section>

      <section className="bg-marfil-claro seccion">
        <div className="contenedor">
          <Encabezado sobre="Beneficios" titulo="Qué puede aportar a una organización" />
          <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {BENEFICIOS.map(([t, x, ic], i) => (
              <Reveal key={t} retraso={(i % 3) * 90}>
                <div className="h-full rounded-xl border-t-2 border-champagne bg-white p-7">
                  <span className="text-petroleo">
                    <Icono nombre={ic} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed">{x}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor">
          <Encabezado sobre="Seis áreas" titulo="Todo el evento, en un único ecosistema" intro="Cada solución conserva su propia tarjeta, con su reto, lo que aporta y el estado de cada funcionalidad." />
          <ul className="mt-8 flex flex-wrap gap-2">
            {MODULOS.map((m) => (
              <li key={m.id}>
                <Link href={`/soluciones#${m.id}`} className="inline-flex min-h-11 items-center rounded-full border border-petroleo/25 px-4 text-sm font-medium text-petroleo transition hover:border-petroleo hover:bg-petroleo hover:text-marfil">
                  Aldaria {m.nombre}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl font-medium leading-relaxed">{MENSAJES.evolucion}</p>
          <p className="mt-3 max-w-3xl leading-relaxed">{MENSAJES.tamanoEvento}</p>
        </div>
      </section>

      <BandaContacto titulo="Diseñemos juntos una solución para tu evento." texto="Hablemos de la gestión de tu evento. Estudiaremos tu caso sin compromiso." boton="Solicita una presentación para tu organización" />
    </>
  );
}
