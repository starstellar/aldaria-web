import { Isotipo } from "./Logo";
import Icono from "./Icono";
import { MODULOS } from "@/content/modulos";

/* Diagrama del ecosistema: la A arquitectónica en el centro y los seis módulos conectados.
   Es decorativo para lectores de pantalla; los módulos se describen en texto en la propia página. */
const C = 260;
const R = 176;
const ANGULOS = [-90, -30, 30, 90, 150, 210];

const punto = (grados, radio = R) => {
  const a = (grados * Math.PI) / 180;
  return [Math.round((C + radio * Math.cos(a)) * 10) / 10, Math.round((C + radio * Math.sin(a)) * 10) / 10];
};

export default function Ecosistema({ className = "" }) {
  const nodos = MODULOS.map((m, i) => ({ ...m, pos: punto(ANGULOS[i]) }));
  const hexagono = nodos.map((n) => n.pos.join(",")).join(" ");

  return (
    <svg viewBox="0 0 520 520" className={className} role="presentation" aria-hidden="true" focusable="false">
      {/* Retícula geométrica discreta */}
      <circle cx={C} cy={C} r={R + 60} fill="none" stroke="#D9C18F" strokeOpacity="0.14" />
      <circle cx={C} cy={C} r={R - 70} fill="none" stroke="#D9C18F" strokeOpacity="0.18" strokeDasharray="2 6" />
      <polygon points={hexagono} fill="none" stroke="#D9C18F" strokeOpacity="0.28" strokeWidth="1" style={{ "--largo": 1100 }} className="trazo" />

      {/* Conexiones con el centro */}
      {nodos.map((n, i) => (
        <line
          key={n.id}
          x1={C}
          y1={C}
          x2={n.pos[0]}
          y2={n.pos[1]}
          stroke="#D9C18F"
          strokeWidth="1.5"
          strokeOpacity="0.7"
          className="trazo"
          style={{ "--largo": R, animationDelay: `${0.25 + i * 0.12}s` }}
        />
      ))}

      {/* Núcleo */}
      <circle cx={C} cy={C} r="46" fill="#142B35" stroke="#D9C18F" strokeWidth="1.5" />
      <Isotipo className="" color="#D9C18F" x={C - 22} y={C - 22} width="44" height="44" />
      <circle cx={C} cy={C} r="58" fill="none" stroke="#D9C18F" strokeOpacity="0.4" className="pulso" />

      {/* Módulos */}
      {nodos.map((n, i) => (
        <g key={n.id} className="aparece" style={{ animationDelay: `${0.6 + i * 0.12}s` }}>
          <rect x={n.pos[0] - 32} y={n.pos[1] - 32} width="64" height="64" rx="10" fill="#1B3A47" stroke="#D9C18F" strokeOpacity="0.8" />
          <Icono nombre={n.icono} x={n.pos[0] - 14} y={n.pos[1] - 14} width="28" height="28" className="text-champagne" style={{ color: "#D9C18F" }} strokeWidth={1.5} />
          <text
            x={n.pos[0]}
            y={n.pos[1] + (ANGULOS[i] === -90 ? -44 : 54)}
            textAnchor="middle"
            fill="#F1E7D5"
            fontSize="14"
            fontFamily="Inter Variable, Inter, system-ui, sans-serif"
            fontWeight="600"
          >
            {n.nombre}
          </text>
        </g>
      ))}
    </svg>
  );
}
