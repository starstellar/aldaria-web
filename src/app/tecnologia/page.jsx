import Icono from "@/components/Icono";
import Reveal from "@/components/Reveal";
import { LeyendaEstados } from "@/components/EstadoBadge";
import EstadoBadge from "@/components/EstadoBadge";
import { BandaContacto, CabeceraPagina, Encabezado } from "@/components/Seccion";

export const metadata = {
  title: "Tecnología de la plataforma",
  description:
    "Plataforma integrada con gestión de usuarios y permisos, códigos QR, control de aforo, mapas online y sin conexión, notificaciones, pedidos y sincronización de operaciones.",
  alternates: { canonical: "/tecnologia" },
};

const CAPACIDADES = [
  { icono: "LayoutDashboard", titulo: "Plataforma integrada", estado: "desarrollo", texto: "Un único entorno compartido por administración, restauración, seguridad y participantes." },
  { icono: "ShieldCheck", titulo: "Usuarios y permisos", estado: "desarrollo", texto: "Cada perfil accede solo a la información y a las acciones que le corresponden." },
  { icono: "ScanLine", titulo: "Códigos QR", estado: "desarrollo", texto: "Credenciales y validación de accesos mediante códigos QR." },
  { icono: "Users", titulo: "Control de aforo", estado: "desarrollo", texto: "Recuento de entradas y salidas para conocer cuántas personas hay en cada momento." },
  { icono: "MapPinned", titulo: "Mapas online y sin conexión", estado: "desarrollo", texto: "Consulta de mapas descargados para zonas con poca cobertura." },
  { icono: "BellRing", titulo: "Notificaciones", estado: "desarrollo", texto: "Avisos a los participantes, como el de que un pedido está listo para recoger." },
  { icono: "UtensilsCrossed", titulo: "Gestión de pedidos", estado: "desarrollo", texto: "Menús, pedidos y seguimiento de su preparación." },
  { icono: "CreditCard", titulo: "Pagos digitales", estado: "prevista", texto: "Cobro digital de pedidos y servicios, con la integración de una pasarela de pago." },
  { icono: "Building2", titulo: "Sincronización de operaciones", estado: "desarrollo", texto: "Almacenamiento temporal de operaciones sin conexión y sincronización posterior." },
];

export default function Tecnologia() {
  return (
    <>
      <CabeceraPagina
        sobre="Tecnología"
        titulo="Una plataforma pensada para el recinto, no solo para la oficina."
        intro="Estas son las capacidades tecnológicas de Aldaria y el estado real de cada una."
      />

      <section className="seccion">
        <div className="contenedor">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPACIDADES.map((c, i) => (
              <Reveal key={c.titulo} retraso={(i % 3) * 90}>
                <article className="flex h-full flex-col rounded-xl border border-petroleo/10 bg-white p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-petroleo text-champagne">
                      <Icono nombre={c.icono} className="h-5 w-5" />
                    </span>
                    <EstadoBadge estado={c.estado} />
                  </div>
                  <h2 className="mt-5 text-lg font-semibold">{c.titulo}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed">{c.texto}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <LeyendaEstados />
          </div>
        </div>
      </section>

      <section className="bg-marfil-claro seccion">
        <div className="contenedor grid gap-12 lg:grid-cols-2">
          <Encabezado
            sobre="Nuestro compromiso"
            titulo="Decimos lo que está hecho, y lo que no."
            intro="No hacemos afirmaciones de seguridad, disponibilidad, certificaciones o funcionamiento sin conexión que no estén técnicamente verificadas. Cuando una capacidad se valide, se marcará como disponible."
          />
          <Reveal>
            <ul className="space-y-5">
              {[
                ["Transparencia", "Cada funcionalidad indica si está disponible, en desarrollo o prevista."],
                ["Privacidad", "Tratamos los datos conforme al RGPD y la normativa española aplicable."],
                ["Datos de pago", "El diseño de la plataforma evita almacenar datos completos de tarjeta; el cobro se delegará en una pasarela de pago especializada."],
              ].map(([t, x]) => (
                <li key={t} className="border-l-2 border-champagne pl-5">
                  <h3 className="text-base font-semibold">{t}</h3>
                  <p className="mt-1 leading-relaxed">{x}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <BandaContacto titulo="¿Quieres ver cómo funciona?" texto="Solicita una demostración y te mostraremos el estado actual de la plataforma." />
    </>
  );
}
