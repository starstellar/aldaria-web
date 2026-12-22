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
  ["Innovación", "Desarrollar herramientas tecnológicas que resuelvan necesidades reales."],
  ["Conectividad", "Integrar personas, espacios, servicios y operaciones."],
  ["Eficiencia", "Reducir tareas innecesarias, tiempos de espera y complejidad operativa."],
  ["Confianza", "Ofrecer herramientas seguras, fiables y transparentes."],
  ["Experiencia", "Diseñar soluciones que resulten sencillas y agradables para todos los perfiles."],
  ["Excelencia", "Cuidar tanto la tecnología como la experiencia visual y comercial."],
  ["Adaptabilidad", "Crear una plataforma escalable que pueda adaptarse a diferentes eventos, dimensiones y mercados."],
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
              Partimos de las ferias y eventos tradicionales de Andalucía, con vocación de crecimiento nacional e internacional y soluciones para distintas tipologías de eventos.
            </p>
          </Reveal>
          <div className="grid gap-6">
            <Reveal className="rounded-xl border-t-2 border-champagne bg-white p-7">
              <h2 className="text-xl font-semibold">Misión</h2>
              <p className="mt-3 leading-relaxed">
                Transformar la gestión de ferias y eventos mediante soluciones tecnológicas que simplifiquen los procesos, mejoren la coordinación y conecten a todos sus participantes.
              </p>
            </Reveal>
            <Reveal retraso={100} className="rounded-xl border-t-2 border-champagne bg-white p-7">
              <h2 className="text-xl font-semibold">Visión</h2>
              <p className="mt-3 leading-relaxed">
                Convertirse en una compañía tecnológica de referencia en España y Europa en el ámbito de la gestión integral de ferias, festivales y eventos.
              </p>
            </Reveal>
          </div>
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
            titulo="Una hoja de ruta en tres etapas"
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Andalucía", "Validación del producto en ferias y eventos andaluces."],
              ["España", "Expansión a ferias, festivales, fiestas populares y eventos privados de otras comunidades."],
              ["Internacional", "Adaptación a otros idiomas, mercados, sistemas de pago y normativas."],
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
