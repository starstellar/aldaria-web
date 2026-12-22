import Link from "next/link";
import Icono from "./Icono";

const BASE =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md px-6 py-3 font-cuerpo text-sm font-semibold tracking-wide transition duration-200 focus-visible:outline-offset-4";

const VARIANTES = {
  /* Sobre azul petróleo: champagne con texto petróleo */
  dorado: "bg-champagne text-petroleo hover:bg-[#E4D0A4]",
  /* Sobre azul petróleo: contorno claro */
  contornoClaro: "border border-marfil/40 text-marfil hover:border-champagne hover:text-champagne",
  /* Sobre fondos claros */
  petroleo: "bg-petroleo text-marfil hover:bg-petroleo-600",
  contorno: "border border-petroleo/40 text-petroleo hover:border-petroleo hover:bg-petroleo/5",
};

export default function Boton({ href, variante = "petroleo", flecha = false, children, className = "", ...resto }) {
  const clases = `${BASE} ${VARIANTES[variante]} ${className}`;
  const contenido = (
    <>
      {children}
      {flecha && <Icono nombre="ArrowRight" className="h-4 w-4" strokeWidth={2} />}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={clases} {...resto}>
        {contenido}
      </Link>
    );
  }
  return (
    <button className={clases} {...resto}>
      {contenido}
    </button>
  );
}
