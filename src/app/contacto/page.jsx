import FormularioContacto from "@/components/FormularioContacto";
import { CabeceraPagina } from "@/components/Seccion";
import { SITE } from "@/content/site";

export const metadata = {
  title: "Contacto y solicitud de demostración",
  description:
    "Solicita una demostración de Aldaria o envíanos tu consulta. Atendemos consultas comerciales y generales para ferias, festivales y eventos.",
  alternates: { canonical: "/contacto" },
};

export default function Contacto({ searchParams }) {
  const tipo = searchParams?.tipo === "general" ? "general" : "comercial";
  return (
    <>
      <CabeceraPagina
        sobre="Contacto"
        titulo="Hablemos de tu próximo evento."
        intro="Cuéntanos qué necesitas. Diferenciamos las consultas comerciales de las generales para responderte desde el equipo adecuado."
      />
      <section className="seccion">
        <div className="contenedor grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <FormularioContacto tipoInicial={tipo} />
          <aside className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold">Comercial</h2>
              <p className="mt-2 text-[15px] leading-relaxed">Demostraciones, propuestas y colaboración con organizaciones, casetas y empresas de catering.</p>
              <a className="mt-2 inline-block font-semibold text-petroleo underline underline-offset-4" href={`mailto:${SITE.emailComercial}`}>
                {SITE.emailComercial}
              </a>
            </div>
            <div>
              <h2 className="text-lg font-semibold">General</h2>
              <p className="mt-2 text-[15px] leading-relaxed">Información sobre Aldaria y cualquier otra consulta.</p>
              <a className="mt-2 inline-block font-semibold text-petroleo underline underline-offset-4" href={`mailto:${SITE.emailGeneral}`}>
                {SITE.emailGeneral}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
