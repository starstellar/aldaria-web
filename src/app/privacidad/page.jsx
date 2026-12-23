import Link from "next/link";
import Boton from "@/components/Boton";
import FormularioContacto from "@/components/FormularioContacto";
import FotoContexto from "@/components/FotoContexto";
import Icono from "@/components/Icono";
import Reveal from "@/components/Reveal";
import { BandaContacto, CabeceraPagina, Encabezado } from "@/components/Seccion";
import { MENSAJES, MODULOS } from "@/content/modulos";

export const metadata = {
  title: "Organizaciones y embajadores de Aldaria",
  description:
    "Para ayuntamientos, entidades organizadoras y gestores de recintos: una nueva forma de gestionar eventos. Y para quien quiera contribuir al crecimiento de Aldaria: embajadores y colaboradores.",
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

const BENEFICIOS_EMB = [
  "Reconocimiento como colaborador de Aldaria.",
  "Acceso anticipado a novedades y presentaciones del proyecto.",
  "Oportunidad de participar en actividades y encuentros relacionados con la marca.",
  "Posibilidad de establecer relaciones profesionales.",
  "Acceso a futuras ventajas o iniciativas para colaboradores.",
  "Participación en el crecimiento de un proyecto tecnológico nacido en Sevilla.",
];

export default function OrganizacionesYEmbajadores() {
  return (
    <>
      <CabeceraPagina
        sobre="Organizaciones y embajadores"
        titulo="Una nueva forma de gestionar eventos."
        intro="Aldaria conecta los servicios, equipos y operaciones de un evento en un único entorno digital, facilitando la coordinación, el seguimiento de la actividad y la gestión operativa."
      />

      <nav aria-label="En esta página" className="border-b border-petroleo/10 bg-marfil-claro">
        <ul className="contenedor flex flex-wrap gap-2 py-4">
          <li>
            <a href="#organizaciones" className="inline-flex min-h-11 items-center rounded-full border border-petroleo/25 px-4 text-sm font-medium text-petroleo transition hover:border-petroleo hover:bg-petroleo hover:text-marfil">
              Para organizaciones
            </a>
          </li>
          <li>
            <a href="#embajadores" className="inline-flex min-h-11 items-center rounded-full border border-petroleo/25 px-4 text-sm font-medium text-petroleo transition hover:border-petroleo hover:bg-petroleo hover:text-marfil">
              Embajadores y colaboradores
            </a>
          </li>
        </ul>
      </nav>

      <div id="organizaciones" className="scroll-mt-24">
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

        <section className="bg-marfil-claro py-8">
          <div className="contenedor flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Boton href="/solicitar-demostracion?tipo=comercial" variante="petroleo" flecha>
              Estudia cómo implantar Aldaria en tu próximo evento
            </Boton>
            <Boton href="/solicitar-demostracion?tipo=comercial" variante="contorno">
              Solicita una presentación para tu organización
            </Boton>
          </div>
        </section>
      </div>

      <div id="embajadores" className="scroll-mt-24">
        <section className="sobre-petroleo reticula bg-petroleo seccion">
          <div className="contenedor">
            <Encabezado
              oscuro
              sobre="Embajadores y colaboradores"
              titulo="Forma parte del crecimiento de Aldaria."
              intro="Hay proyectos que crecen gracias a las personas que creen en ellos. En Aldaria queremos conectar con personas que compartan nuestra visión y quieran contribuir a impulsar una nueva forma de gestionar eventos."
            />
          </div>
        </section>
      <section className="seccion">
        <div className="contenedor grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-semibold">Qué es un embajador Aldaria</h2>
            <p className="mt-4 leading-relaxed">
              Una persona que ayuda a dar visibilidad al proyecto, comparte su propuesta de valor y puede poner en contacto a Aldaria con profesionales, empresas u organizaciones interesadas.
            </p>
            <p className="mt-4 leading-relaxed">
              No hace falta organizar eventos ni trabajar en una empresa cliente. Aldaria quiere construir una comunidad de personas y profesionales que compartan su visión.
            </p>
            <p className="mt-4 rounded-lg border border-petroleo/10 bg-white p-4 text-sm leading-relaxed">
              Esto no es un programa de afiliación: no hay comisiones ni recompensas económicas definidas. Cualquier beneficio estaría sujeto a las condiciones de colaboración que se acuerden.
            </p>
          </Reveal>
          <FotoContexto id="embajadores" />
        </div>
      </section>

      <section className="bg-marfil-claro seccion">
        <div className="contenedor">
          <Encabezado sobre="Beneficios potenciales" titulo="Lo que podría aportarte colaborar" intro="Posibles beneficios, sujetos a las condiciones de colaboración." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {BENEFICIOS_EMB.map((b, i) => (
              <Reveal as="li" key={b} retraso={(i % 2) * 80} className="rounded-lg border-l-2 border-champagne bg-white p-5">
                {b}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="seccion" id="formulario">
        <div className="contenedor grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Encabezado
            sobre="Formulario de interés"
            titulo="¿Te gustaría formar parte de Aldaria?"
            intro="Si compartes nuestra visión y quieres ayudarnos a conectar con nuevas personas, empresas y oportunidades, nos encantará conocerte. Cuéntanos brevemente quién eres y cómo te gustaría colaborar."
          />
          <FormularioContacto tipoInicial="embajador" fijo />
        </div>
      </section>
      </div>

      <BandaContacto titulo="Diseñemos juntos una solución para tu evento." texto="Hablemos de la gestión de tu evento. Estudiaremos tu caso sin compromiso." boton="Solicita una presentación para tu organización" />
    </>
  );
}
