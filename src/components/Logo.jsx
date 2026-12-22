/* Isotipo y logotipo de Aldaria. Forma plana y geométrica: una A arquitectónica cuyo hueco interior es un
   acceso en arco. Sin degradados, sombras ni efectos.
   fondo="oscuro": símbolo en champagne y nombre en marfil (versión principal sobre azul petróleo).
   fondo="claro": versión monocromática en azul petróleo, porque el champagne no contrasta sobre fondos claros. */

export function Isotipo({ className = "h-9 w-9", color = "currentColor", titulo, ...resto }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke={color}
      strokeWidth="4.5"
      strokeLinejoin="miter"
      strokeLinecap="butt"
      className={className}
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      focusable="false"
      {...resto}
    >
      {/* Montantes de la A */}
      <path d="M7 58 L32 7 L57 58" />
      {/* Acceso interior en arco apuntado */}
      <path d="M23 58 V43 Q23 33 32 27.5 Q41 33 41 43 V58" />
    </svg>
  );
}

export default function Logo({ variante = "horizontal", fondo = "oscuro", className = "" }) {
  const oscuro = fondo === "oscuro";
  const colorSimbolo = oscuro ? "#D9C18F" : "#142B35";
  const colorTexto = oscuro ? "text-marfil" : "text-petroleo";

  if (variante === "isotipo") {
    return <Isotipo className={`h-9 w-9 ${className}`} color={colorSimbolo} titulo="Aldaria" />;
  }

  const vertical = variante === "vertical";
  return (
    <span
      className={`inline-flex ${vertical ? "flex-col items-center gap-3" : "items-center gap-3"} ${className}`}
      aria-label="Aldaria"
    >
      <Isotipo className={vertical ? "h-14 w-14" : "h-9 w-9"} color={colorSimbolo} />
      <span className={`font-titulo font-semibold leading-none tracking-[0.06em] ${colorTexto} ${vertical ? "text-2xl" : "text-[1.35rem]"}`}>
        Aldaria
      </span>
    </span>
  );
}
