import Boton from "@/components/Boton";
import Ecosistema from "@/components/Ecosistema";
import Icono from "@/components/Icono";
import Reveal from "@/components/Reveal";
import TarjetaModulo from "@/components/TarjetaModulo";
import { LeyendaEstados } from "@/components/EstadoBadge";
import { BandaContacto, Encabezado } from "@/components/Seccion";
import FotoContexto from "@/components/FotoContexto";
import HuecoVideo from "@/components/HuecoVideo";
import { MENSAJES, MODULOS, PERFILES, SECTORES } from "@/content/modulos";
import { SITE } from "@/content/site";
import Link from "next/link";

export const metadata = {
  title: { absolute: "Aldaria | Software para la gestión inteligente de ferias y eventos" },
  description:
    "Plataforma para gestionar ferias, festivales y eventos: control de accesos con QR, aforo, pedidos de restauración, pagos, mapas y comunicación en un único entorno.",
  alternates: { canonical: "/" },
};

const PILARES = [
  {
    titulo: "Integración",
    texto: "Un único entorno para administración, restauración, accesos y participantes, en lugar de herramientas sueltas.",
    icono: "LayoutDashboard",
  },
  {
    titulo: "Control",
    texto: "Información centralizada sobre la actividad y los pedidos para coordinar mejor al equipo.",
    icono: "ScanLine",
  },
  {
    titulo: "Experiencia",
    texto: "Una experiencia sencilla para perfiles con necesidades muy distintas, desde quien gestiona hasta quien asiste.",
    icono: "Users",
  },
];

export default function Inicio() {
  return (
    <>
      {/* HERO */}
      <section className="sobre-petroleo reticula relative overflow-hidden bg-petroleo">
        <div className="contenedor grid items-center gap-12 py-10 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div>
            <p className="sobre aparece text-champagne">Aldaria · {SITE.eslogan}</p>
            <div className="linea-champagne my-6" />
            <h1 className="aparece text-4xl font-semibold leading-[1.1] !text-marfil sm:text-5xl lg:text-[3.4rem]" style={{ animationDelay: "0.1s" }}>
              Todos los servicios de tu evento. Conectados en una plataforma.
            </h1>
            <p className="aparece mt-6 max-w-xl text-lg leading-relaxed text-marfil/85" style={{ animationDelay: "0.2s" }}>
              Aldaria conecta la gestión, la restauración, los accesos, los pagos, los mapas y la comunicación para simplificar la organización y mejorar la experiencia de cada evento.
            </p>
            <div className="aparece mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
              <Boton href="/solicitar-demostracion?tipo=comercial" variante="dorado" flecha>
                Solicitar una demostración
              </Boton>
              <Boton href="/soluciones" variante="contornoClaro">
                Explorar soluciones
              </Boton>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[520px]">
            <Ecosistema className="h-auto w-full" />
          </div>
        </div>
      </section>

      {/* UN ÚNICO ENTORNO */}
      <section className="seccion">
        <div className="contenedor">
          <Encabezado
            sobre="Un ecosistema, no una lista de herramientas"
            titulo="Un único entorno. Todos los servicios conectados."
            intro="La complejidad operativa de un evento puede gestionarse desde una plataforma centralizada, intuitiva y conectada. Cada módulo funciona por sí mismo, pero cobra todo su valor cuando se conectan entre sí."
          />
          <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-3">
            {PILARES.map((p, i) => (
              <Reveal key={p.titulo} retraso={i * 100}>
                <div className="h-full border-t-2 border-champagne bg-marfil-claro p-7">
                  <span className="text-petroleo">
                    <Icono nombre={p.icono} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{p.titulo}</h3>
                  <p className="mt-3 leading-relaxed">{p.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ORIGEN */}
      <section className="seccion pb-0">
        <div className="contenedor grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Encabezado sobre="Origen" titulo="Una empresa tecnológica con raíces sevillanas" intro="Aldaria nace en Sevilla con una visión: impulsar la evolución tecnológica de nuestros eventos sin perder aquello que los hace únicos." />
          <Reveal className="grid grid-cols-2 gap-3">
            <FotoContexto id="inicioContexto" className="aspect-[4/5]" />
            <FotoContexto id="inicioMockup" className="aspect-[4/5]" />
          </Reveal>
        </div>
        <div className="contenedor mt-6">
          <Link href="/empresa" className="inline-flex min-h-11 items-center gap-2 font-semibold text-petroleo underline underline-offset-4">
            Conocer la empresa <Icono nombre="ArrowRight" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* DEMOSTRACIÓN */}
      <section className="seccion pt-0">
        <div className="contenedor">
          <Encabezado centrado sobre="Demostración" titulo="Así se conectan los módulos" intro="Un recorrido visual por el ecosistema de Aldaria." />
          <div className="mt-10">
            <HuecoVideo />
          </div>
        </div>
      </section>

      {/* ECOSISTEMA */}
      <section className="bg-marfil-claro seccion">
        <div className="contenedor">
          <Encabezado
            sobre="Soluciones"
            titulo="Seis áreas de un evento, una sola plataforma"
            intro="Gestión, restauración, accesos, pagos, mapas y comunicación, pensadas para trabajar juntas."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MODULOS.map((m, i) => (
              <Reveal key={m.id} retraso={(i % 3) * 100}>
                <Link href={`/soluciones#${m.id}`} className="block h-full rounded-xl focus-visible:outline-offset-4">
                  <TarjetaModulo modulo={m} />
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 rounded-lg border border-petroleo/10 bg-white p-5">
            <p className="mb-3 text-sm font-semibold text-petroleo">Transparencia sobre el estado de cada capacidad</p>
            <LeyendaEstados />
          </div>
          <div className="mt-8">
            <Boton href="/soluciones" variante="petroleo" flecha>
              Ver todas las soluciones
            </Boton>
          </div>
        </div>
      </section>

      {/* PERFILES */}
      <section className="seccion">
        <div className="contenedor">
          <Encabezado
            sobre="Perfiles"
            titulo="Pensada para cada equipo del evento"
            intro="Cuatro perfiles de usuario dentro del mismo entorno."
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-petroleo/10 bg-petroleo/10 sm:grid-cols-2">
            {PERFILES.map((p, i) => (
              <Reveal key={p.nombre} retraso={i * 80} className="bg-white p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-petroleo text-champagne">
                  <Icono nombre={p.icono} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{p.nombre}</h3>
                <p className="mt-2 leading-relaxed">{p.texto}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTORES */}
      <section className="sobre-petroleo reticula bg-petroleo seccion">
        <div className="contenedor">
          <Encabezado
            oscuro
            sobre="Sectores"
            titulo="Pensada para distintos tipos de evento"
            intro="Cada evento tiene sus propias necesidades. Aldaria puede estudiarse para eventos de distintas dimensiones y características, sin limitarse a las grandes ferias."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-3">
            {SECTORES.map((s, i) => (
              <Reveal as="li" key={s.id} retraso={i * 70}>
                <Link
                  href={`/sectores#${s.id}`}
                  className="flex h-full flex-col rounded-lg border border-champagne/25 p-5 transition hover:border-champagne hover:bg-petroleo-600"
                >
                  <span className="text-champagne">
                    <Icono nombre={s.icono} className="h-6 w-6" />
                  </span>
                  <span className="mt-4 font-titulo font-semibold text-marfil">{s.nombre}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* TECNOLOGÍA */}
      <section className="seccion">
        <div className="contenedor grid items-start gap-12 lg:grid-cols-2">
          <Encabezado
            sobre="Tecnología"
            titulo="Preparada para entornos con conectividad limitada"
            intro="En un evento con miles de personas, la conectividad no siempre está garantizada. Hoy, el acceso al mapa del recinto y al carné digital de socios está disponible también sin conexión. El resto de capacidades se presentan con su estado."
          />
          <Reveal>
            <ul className="space-y-4">
              {[
                "Plataforma integrada para varios perfiles",
                "Mapa del recinto, también sin conexión",
                "Carné digital de socios, también sin conexión",
                "Entradas y salidas mediante QR",
                "Pedidos desde la aplicación y pagos bancarios integrados",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 border-b border-petroleo/10 pb-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-petroleo text-champagne">
                    <Icono nombre="Check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Boton href="/soluciones#tecnologia" variante="contorno" flecha>
                Ver la tecnología
              </Boton>
            </div>
          </Reveal>
        </div>
      </section>

      <BandaContacto titulo="Cuéntanos qué evento organizas." texto={MENSAJES.tamanoEvento} />
    </>
  );
}
