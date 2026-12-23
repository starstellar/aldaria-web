import Icono from "@/components/Icono";
import Reveal from "@/components/Reveal";
import { BandaContacto, CabeceraPagina, Encabezado } from "@/components/Seccion";

export const metadata = {
  title: "Empresa: misión, visión y valores",
  description:
    "Aldaria es una compañía tecnológica que desarrolla soluciones digitales para la gestión integral de ferias, festivales y eventos. Conoce su misión, visión y valores.",
  alternates: { canonical: "/empresa" },
};

const VALORES = [
  ["Innovación", "Desarrollar soluciones que respondan a necesidades operativas reales."],
  ["Integración", "Conectar servicios, equipos y personas."],
  ["Eficiencia", "Reducir fricciones y facilitar la gestión."],
  ["Fiabilidad", "Priorizar la estabilidad y el funcionamiento de la plataforma."],
  ["Cercanía", "Comprender las necesidades de organizadores, empresas y usuarios."],
  ["Tradición y evolución", "Utilizar la tecnología para mejorar eventos que forman parte de nuestra cultura."],
  ["Transparencia", "Comunicar con claridad las funcionalidades disponibles y su estado de desarrollo."],
];

export default function Empresa() {
  return (
    <>
      <CabeceraPagina
        sobre="Empresa"
        titulo="Tecnología que conecta espacios, personas y servicios."
        intro="Aldaria es una empresa tecnológica especializada en soluciones digitales para la gestión integral de ferias y eventos."
      />

      <section className="seccion">
        <div className="contenedor grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-semibold">Quiénes somos</h2>
            <p className="mt-4 leading-relaxed">
              Conectamos en una única plataforma a organizadores, administradores, empresas de restauración, equipos de seguridad, profesionales y asistentes. Integramos gestión, comunicación, control de accesos, aforo, restauración, pedidos, pagos y movilidad para simplificar las operaciones y mejorar la experiencia de todos los participantes.
            </p>
            <p className="mt-4 leading-relaxed">
              Aldaria está pensada como una solución para cualquier tipo de evento y territorio.
            </p>
          </Reveal>
          <div className="grid gap-6">
            <Reveal className="rounded-xl border-t-2 border-champagne bg-white p-7">
              <h2 className="text-xl font-semibold">Misión</h2>
              <p className="mt-3 leading-relaxed">
                Desarrollar soluciones tecnológicas que faciliten la organización, gestión y experiencia de ferias y eventos, conectando sus diferentes servicios y participantes en un entorno digital integrado.
              </p>
            </Reveal>
            <Reveal retraso={100} className="rounded-xl border-t-2 border-champagne bg-white p-7">
              <h2 className="text-xl font-semibold">Visión</h2>
              <p className="mt-3 leading-relaxed">
                Convertirse en una plataforma tecnológica de referencia para la gestión integral de eventos, comenzando en Andalucía y extendiendo progresivamente su presencia al mercado nacional e internacional.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-marfil-claro seccion">
        <div className="contenedor grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Encabezado sobre="Origen" titulo="Una empresa tecnológica con raíces sevillanas" />
            <Reveal>
              <blockquote className="mt-8 border-l-2 border-champagne pl-5 text-lg leading-relaxed text-petroleo">
                Aldaria nace en Sevilla con una visión: impulsar la evolución tecnológica de nuestros eventos sin perder aquello que los hace únicos. Un proyecto que apuesta por el talento sevillano, el emprendimiento y la innovación para conectar tradición y futuro.
              </blockquote>
            </Reveal>
          </div>
          <Reveal>
            <ul className="space-y-4">
              {[
                ["Equipo de desarrollo sevillano", "Impulsamos el desarrollo de soluciones digitales desde Sevilla."],
                ["Emprendimiento y talento joven", "Queremos contribuir al emprendimiento tecnológico de la ciudad y poner en valor el talento joven."],
                ["Tradición sin folclorismo", "Aplicar tecnología, innovación y conocimiento a eventos que conservan una tradición, una identidad y un funcionamiento propios."],
              ].map(([t, x]) => (
                <li key={t} className="rounded-lg bg-white p-5">
                  <h3 className="text-base font-semibold">{t}</h3>
                  <p className="mt-1 leading-relaxed">{x}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="sobre-petroleo reticula bg-petroleo seccion">
        <div className="contenedor">
          <Encabezado oscuro sobre="Valores" titulo="Lo que guía nuestro trabajo" />
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl bg-champagne/20 sm:grid-cols-2 lg:grid-cols-3">
            {VALORES.map(([t, x], i) => (
              <Reveal key={t} retraso={(i % 3) * 80} className="bg-petroleo p-7">
                <span className="text-champagne">
                  <Icono nombre="Check" className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <h3 className="mt-4 text-lg font-semibold !text-marfil">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-marfil/80">{x}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor">
          <Encabezado
            sobre="Crecimiento"
            titulo="Una expansión progresiva"
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Andalucía", "Punto de partida del proyecto."],
              ["España", "Extensión progresiva al mercado nacional."],
              ["Internacional", "Extensión progresiva al mercado internacional."],
            ].map(([t, x], i) => (
              <Reveal as="li" key={t} retraso={i * 100} className="rounded-xl border border-petroleo/10 bg-white p-7">
                <span className="font-titulo text-4xl font-semibold text-champagne [-webkit-text-stroke:1px_#142B35]">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed">{x}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <BandaContacto />
    </>
  );
}
