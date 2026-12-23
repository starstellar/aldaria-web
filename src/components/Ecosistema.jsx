"use client";

import Link from "next/link";
import { useState } from "react";
import { Isotipo } from "./Logo";
import Icono from "./Icono";
import { MODULOS } from "@/content/modulos";

/* Ecosistema interactivo: la A arquitectónica en el centro y los seis módulos conectados.
   Cada módulo es un botón (ratón, teclado y táctil; no depende de :hover). Al seleccionarlo se
   destaca y se muestra su descripción, lo que aporta y el enlace a su tarjeta en Soluciones. */
const C = 260;
const R = 176;
const ANGULOS = [-90, -30, 30, 90, 150, 210];

const punto = (grados, radio = R) => {
  const a = (grados * Math.PI) / 180;
  return [Math.round((C + radio * Math.cos(a)) * 10) / 10, Math.round((C + radio * Math.sin(a)) * 10) / 10];
};

export default function Ecosistema({ className = "" }) {
  const [activo, setActivo] = useState(null);
  const nodos = MODULOS.map((m, i) => ({ ...m, pos: punto(ANGULOS[i]), arriba: ANGULOS[i] === -90 }));
  const hexagono = nodos.map((n) => n.pos.join(",")).join(" ");
  const sel = nodos.find((n) => n.id === activo);

  const alternar = (id) => setActivo((a) => (a === id ? null : id));
  const teclas = (e, id) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      alternar(id);
    } else if (e.key === "Escape") {
      setActivo(null);
    }
  };

  return (
    <div>
      <svg viewBox="0 0 520 520" className={className} role="group" aria-label="Los seis módulos de Aldaria conectados. Selecciona uno para ver su descripción.">
        <circle cx={C} cy={C} r={R + 60} fill="none" stroke="#D9C18F" strokeOpacity="0.14" />
        <circle cx={C} cy={C} r={R - 70} fill="none" stroke="#D9C18F" strokeOpacity="0.18" strokeDasharray="2 6" />
        <polygon points={hexagono} fill="none" stroke="#D9C18F" strokeOpacity="0.28" strokeWidth="1" style={{ "--largo": 1100 }} className="trazo" />

        {nodos.map((n, i) => (
          <line
            key={n.id}
            x1={C}
            y1={C}
            x2={n.pos[0]}
            y2={n.pos[1]}
            stroke="#D9C18F"
            strokeWidth={activo === n.id ? 3 : 1.5}
            strokeOpacity={activo && activo !== n.id ? 0.35 : 0.8}
            className="trazo"
            style={{ "--largo": R, animationDelay: `${0.25 + i * 0.12}s` }}
          />
        ))}

        <circle cx={C} cy={C} r="46" fill="#142B35" stroke="#D9C18F" strokeWidth="1.5" />
        <Isotipo className="" color="#D9C18F" x={C - 22} y={C - 22} width="44" height="44" aria-hidden="true" />
        <circle cx={C} cy={C} r="58" fill="none" stroke="#D9C18F" strokeOpacity="0.4" className="pulso" />

        {nodos.map((n, i) => {
          const on = activo === n.id;
          return (
            <g
              key={n.id}
              className="aparece nodo-eco"
              style={{ animationDelay: `${0.6 + i * 0.12}s`, cursor: "pointer", outline: "none" }}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`Aldaria ${n.nombre}`}
              onClick={() => alternar(n.id)}
              onKeyDown={(e) => teclas(e, n.id)}
            >
              <rect x={n.pos[0] - 44} y={n.pos[1] - (n.arriba ? 62 : 44)} width="88" height="106" rx="12" fill="transparent" className="foco-eco" />
              <rect x={n.pos[0] - 32} y={n.pos[1] - 32} width="64" height="64" rx="10" fill={on ? "#D9C18F" : "#1B3A47"} stroke="#D9C18F" strokeOpacity={on ? 1 : 0.8} strokeWidth={on ? 2 : 1} />
              <Icono nombre={n.icono} x={n.pos[0] - 14} y={n.pos[1] - 14} width="28" height="28" style={{ color: on ? "#142B35" : "#D9C18F" }} strokeWidth={1.5} />
              <text
                x={n.pos[0]}
                y={n.pos[1] + (n.arriba ? -44 : 54)}
                textAnchor="middle"
                fill={on ? "#D9C18F" : "#F1E7D5"}
                fontSize="14"
                fontFamily="Inter Variable, Inter, system-ui, sans-serif"
                fontWeight={on ? 700 : 600}
              >
                {n.nombre}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-4 min-h-[11.5rem] rounded-lg border border-champagne/30 bg-petroleo-600/60 p-5 text-marfil" aria-live="polite">
        {sel ? (
          <>
            <p className="font-titulo text-lg font-semibold !text-champagne">Aldaria {sel.nombre}</p>
            <p className="mt-2 text-sm leading-relaxed text-marfil/90">{sel.resumen}</p>
            <p className="mt-2 text-sm leading-relaxed text-marfil/90">
              <span className="font-semibold text-marfil">Qué aporta: </span>
              {sel.aporta}
            </p>
            <Link href={`/soluciones#${sel.id}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-champagne underline-offset-4 hover:underline">
              Descubrir Aldaria {sel.nombre}
              <Icono nombre="ArrowRight" className="h-4 w-4" />
            </Link>
          </>
        ) : (
          <p className="text-sm leading-relaxed text-marfil/80">Toca o selecciona un módulo para ver qué hace y cómo se conecta con el resto.</p>
        )}
      </div>
    </div>
  );
}
