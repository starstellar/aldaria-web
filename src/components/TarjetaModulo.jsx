import Icono from "./Icono";
import EstadoBadge from "./EstadoBadge";

/* Tarjeta de un módulo. En su versión completa muestra problema, beneficio y funciones con su estado. */
export default function TarjetaModulo({ modulo, completa = false }) {
  return (
    <article id={completa ? modulo.id : undefined} className="flex h-full flex-col rounded-xl border border-petroleo/10 bg-white p-7 shadow-[0_1px_0_rgba(20,43,53,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(20,43,53,0.45)] sm:p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-petroleo text-champagne">
        <Icono nombre={modulo.icono} className="h-6 w-6" />
      </span>
      <h3 className="mt-6 text-xl font-semibold">Aldaria {modulo.nombre}</h3>
      <p className="mt-3 text-[15px] leading-relaxed">{modulo.resumen}</p>

      {completa && (
        <>
          <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
            <div>
              <dt className="sobre text-[#5B6F63]">El reto</dt>
              <dd className="mt-1">{modulo.reto}</dd>
            </div>
            <div>
              <dt className="sobre text-[#5B6F63]">Lo que aporta</dt>
              <dd className="mt-1">{modulo.aporta}</dd>
            </div>
          </dl>
          <p className="sobre mt-6 text-[#5B6F63]">Funcionalidades</p>
          <ul className="mt-3 divide-y divide-petroleo/10 border-y border-petroleo/10">
            {modulo.funciones.map((f) => (
              <li key={f.id} className="flex items-start justify-between gap-3 py-2.5 text-sm">
                <span>{f.texto}</span>
                <EstadoBadge estado={f.estado} />
              </li>
            ))}
          </ul>
          {modulo.nota && <p className="mt-3 text-[13px] leading-relaxed text-carbon">{modulo.nota}</p>}
        </>
      )}
    </article>
  );
}
