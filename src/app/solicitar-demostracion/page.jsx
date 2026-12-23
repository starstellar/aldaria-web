import Link from "next/link";
import FormularioContacto from "@/components/FormularioContacto";
import { CabeceraPagina } from "@/components/Seccion";
import { SITE } from "@/content/site";

export const metadata = {
  title: "Solicitar una demostración y contacto",
  description:
    "Solicita una demostración de Aldaria o envíanos tu consulta. Atendemos consultas comerciales y generales para ferias, festivales y eventos.",
  alternates: { canonical: "/solicitar-demostracion" },
};

export default function SolicitarDemostracion({ searchParams }) {
  const tipo = ["general", "embajador"].includes(searchParams?.tipo) ? searchParams.tipo : "comercial";
  return (
    <>
      <CabeceraPagina
        sobre="Solicitar una demostración"
        titulo="Hablemos de tu próximo evento."
        intro="Solicita una demostración o cuéntanos qué necesitas. Diferenciamos las consultas comerciales, las generales y las de colaboración para responderte desde el equipo adecuado."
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
            <div>
              <h2 className="text-lg font-semibold">Embajadores y colaboradores</h2>
              <p className="mt-2 text-[15px] leading-relaxed">Si quieres contribuir a dar a conocer Aldaria, selecciona «Embajador o colaborador» en el formulario o consulta <Link className="font-semibold text-petroleo underline underline-offset-4" href="/organizaciones#embajadores">cómo participar</Link>.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
