import { ESTADOS, MENSAJES } from "@/content/modulos";

const ESTILOS = {
  disponible: "border-salvia bg-salvia/15 text-[#34473B]",
  desarrollo: "border-champagne bg-champagne/25 text-petroleo",
  prevista: "border-petroleo/25 bg-transparent text-carbon",
};

export default function EstadoBadge({ estado }) {
  const e = ESTADOS[estado];
  if (!e) return null;
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${ESTILOS[estado]}`}
      title={e.descripcion}
    >
      {e.etiqueta}
    </span>
  );
}

export function LeyendaEstados({ oscura = false }) {
  return (
    <div className={`text-xs ${oscura ? "text-marfil/80" : "text-carbon"}`}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {Object.entries(ESTADOS).map(([id, e]) => (
          <span key={id} className="inline-flex items-center gap-2">
            <EstadoBadge estado={id} />
            <span>{e.descripcion}</span>
          </span>
        ))}
      </div>
      <p className="mt-3 leading-relaxed">Solo las funcionalidades con etiqueta tienen un estado declarado.</p>
      <p className="mt-1 font-medium leading-relaxed">{MENSAJES.evolucion}</p>
    </div>
  );
}
