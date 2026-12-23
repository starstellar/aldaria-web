import Reveal from "./Reveal";
import Boton from "./Boton";

/* Encabezado de sección: sobretítulo, línea champagne, título e introducción */
export function Encabezado({ sobre, titulo, intro, oscuro = false, centrado = false, nivel = "h2" }) {
  const H = nivel;
  return (
    <Reveal className={centrado ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {sobre && <p className={`sobre ${oscuro ? "text-champagne" : "text-[#5B6F63]"}`}>{sobre}</p>}
      <div className={`linea-champagne my-5 ${centrado ? "mx-auto" : ""}`} />
      <H className={`text-3xl font-semibold leading-tight sm:text-4xl ${oscuro ? "!text-marfil" : ""}`}>{titulo}</H>
      {intro && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${oscuro ? "text-marfil/85" : "text-carbon"}`}>{intro}</p>}
    </Reveal>
  );
}

/* Cabecera de páginas interiores, sobre azul petróleo */
export function CabeceraPagina({ sobre, titulo, intro }) {
  return (
    <section className="sobre-petroleo reticula bg-petroleo">
      <div className="contenedor py-14 sm:py-24">
        <p className="sobre aparece text-champagne">{sobre}</p>
        <div className="linea-champagne my-5" />
        <h1 className="aparece max-w-3xl text-4xl font-semibold leading-tight !text-marfil sm:text-5xl" style={{ animationDelay: "0.1s" }}>
          {titulo}
        </h1>
        {intro && (
          <p className="aparece mt-6 max-w-2xl text-lg leading-relaxed text-marfil/85" style={{ animationDelay: "0.2s" }}>
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}

/* Banda final de llamada a la acción */
export function BandaContacto({ titulo = "Hablemos de tu próximo evento.", texto = "Cuéntanos qué necesitas y te enseñaremos cómo encaja Aldaria en tu operativa.", boton = "Solicitar una demostración" }) {
  return (
    <section className="sobre-petroleo reticula bg-petroleo">
      <div className="contenedor flex flex-col items-start justify-between gap-8 py-12 sm:py-20 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold !text-marfil sm:text-4xl">{titulo}</h2>
          <p className="mt-4 text-marfil/85">{texto}</p>
        </div>
        <BotonesBanda boton={boton} />
      </div>
    </section>
  );
}

function BotonesBanda({ boton }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Boton href="/solicitar-demostracion?tipo=comercial" variante="dorado" flecha>
        {boton}
      </Boton>
      <Boton href="/solicitar-demostracion?tipo=general" variante="contornoClaro">
        Consulta general
      </Boton>
    </div>
  );
}
