import Icono from "@/components/Icono";
import Reveal from "@/components/Reveal";
import { LeyendaEstados } from "@/components/EstadoBadge";
import EstadoBadge from "@/components/EstadoBadge";
import { BandaContacto, CabeceraPagina, Encabezado } from "@/components/Seccion";
import { CAPACIDADES, ESTADOS, MENSAJES } from "@/content/modulos";

export const metadata = {
  title: "Tecnología de la plataforma",
  description:
    "Plataforma integrada para eventos: mapa del recinto y carné digital de socios también sin conexión, entradas y salidas mediante QR, pedidos desde la aplicación y pagos bancarios integrados.",
  alternates: { canonical: "/tecnologia" },
};

const CON_ESTADO = Object.values(CAPACIDADES).filter((c) => c.estado);
const SIN_CONEXION = Object.values(CAPACIDADES).filter((c) => c.offline);

export default function Tecnologia() {
  return (
    <>
      <CabeceraPagina
        sobre="Tecnología"
        titulo="Una plataforma pensada para el recinto, no solo para la oficina."
        intro="Estas son las funcionalidades de Aldaria con estado declarado: lo que ya está disponible, lo que se está desarrollando y lo que está previsto."
      />

      <section className="seccion">
        <div className="contenedor">
          <div className="grid gap-10 lg:grid-cols-3">
            {Object.entries(ESTADOS).map(([id, e]) => {
              const lista = CON_ESTADO.filter((c) => c.estado === id);
              return (
                <Reveal key={id}>
                  <div className="h-full rounded-xl border border-petroleo/10 bg-white p-7">
                    <EstadoBadge estado={id} />
                    <ul className="mt-5 divide-y divide-petroleo/10">
                      {lista.map((c) => (
                        <li key={c.texto} className="py-3 text-[15px] leading-relaxed">
                          {c.texto}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10">
            <LeyendaEstados />
          </div>
        </div>
      </section>

      <section className="bg-marfil-claro seccion">
        <div className="contenedor grid gap-12 lg:grid-cols-2">
          <Encabezado
            sobre="Conectividad limitada"
            titulo="Qué funciona también sin conexión"
            intro="En un evento con miles de personas, la conectividad no siempre está garantizada. Por ahora, solo estas dos funcionalidades están disponibles también sin conexión. No atribuimos funcionamiento sin conexión a pedidos, pagos, control QR ni comunicaciones."
          />
          <Reveal>
            <ul className="space-y-5">
              {SIN_CONEXION.map((c) => (
                <li key={c.texto} className="flex items-start justify-between gap-3 border-l-2 border-champagne pl-5">
                  <span className="font-semibold">{c.texto}</span>
                  <EstadoBadge estado={c.estado} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor grid gap-12 lg:grid-cols-2">
          <Encabezado
            sobre="Control de accesos y aforo"
            titulo="Cuatro capacidades distintas"
            intro="Disponer de códigos QR no implica disponer de todo el control de aforo. Por eso las presentamos por separado."
          />
          <Reveal>
            <ul className="space-y-4">
              {["qr-entradas", "qr-salidas", "aforo-seguimiento", "aforo-tiempo-real"].map((id) => (
                <li key={id} className="flex items-start justify-between gap-3 border-b border-petroleo/10 pb-3">
                  <span>{CAPACIDADES[id].texto}</span>
                  <EstadoBadge estado={CAPACIDADES[id].estado} />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed">Las capacidades sin etiqueta no tienen un estado declarado.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-marfil-claro seccion">
        <div className="contenedor">
          <Encabezado
            sobre="Nuestro compromiso"
            titulo="Decimos lo que está hecho, y lo que no."
            intro={MENSAJES.evolucion}
          />
        </div>
      </section>

      <BandaContacto titulo="¿Quieres ver cómo funciona?" texto="Solicita una demostración y te mostraremos el estado actual de la plataforma." />
    </>
  );
}
