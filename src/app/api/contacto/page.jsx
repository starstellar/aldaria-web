import FormularioContacto from "@/components/FormularioContacto";
import FotoContexto from "@/components/FotoContexto";
import Reveal from "@/components/Reveal";
import { CabeceraPagina, Encabezado } from "@/components/Seccion";

export const metadata = {
  title: "Embajadores y colaboradores de Aldaria",
  description: "Forma parte del crecimiento de Aldaria: si compartes nuestra visión y quieres ayudarnos a conectar con personas, empresas y oportunidades, nos encantará conocerte.",
  alternates: { canonical: "/embajadores" },
};

const BENEFICIOS = [
  "Reconocimiento como colaborador de Aldaria.",
  "Acceso anticipado a novedades y presentaciones del proyecto.",
  "Oportunidad de participar en actividades y encuentros relacionados con la marca.",
  "Posibilidad de establecer relaciones profesionales.",
  "Acceso a futuras ventajas o iniciativas para colaboradores.",
  "Participación en el crecimiento de un proyecto tecnológico nacido en Sevilla.",
];

export default function Embajadores() {
  return (
    <>
      <CabeceraPagina
        sobre="Embajadores y colaboradores"
        titulo="Forma parte del crecimiento de Aldaria."
        intro="Hay proyectos que crecen gracias a las personas que creen en ellos. En Aldaria queremos conectar con personas que compartan nuestra visión y quieran contribuir a impulsar una nueva forma de gestionar eventos."
      />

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
            {BENEFICIOS.map((b, i) => (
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
    </>
  );
}
