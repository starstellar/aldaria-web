"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SITE } from "@/content/site";

const TIPOS_EVENTO = ["Feria", "Festival", "Evento corporativo", "Recinto o espacio de eventos", "Fiesta popular", "Otro"];
const FINALIDAD = {
  comercial: "atender tu solicitud comercial o de demostración",
  general: "responder a tu consulta",
  embajador: "valorar tu interés en colaborar con Aldaria y responderte",
};
const CAMPO =
  "mt-1.5 w-full rounded-md border border-petroleo/25 bg-white px-4 py-3 text-base text-carbon placeholder:text-carbon/50 focus:border-petroleo";

export default function FormularioContacto({ tipoInicial = "comercial", fijo = false }) {
  const [tipo, setTipo] = useState(["general", "embajador"].includes(tipoInicial) ? tipoInicial : "comercial");
  const [estado, setEstado] = useState("reposo"); // reposo | enviando | enviado | error | sinConfigurar
  const [errores, setErrores] = useState({});
  const [mensajeError, setMensajeError] = useState("");
  const abierto = useRef(0);

  useEffect(() => {
    abierto.current = Date.now();
  }, []);

  const correoDestino = tipo === "comercial" ? SITE.emailComercial : tipo === "embajador" ? SITE.emailEmbajadores || SITE.emailGeneral : SITE.emailGeneral;

  const enviar = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const datos = Object.fromEntries(f.entries());
    const nuevos = {};
    if (!datos.nombre?.trim()) nuevos.nombre = "Escribe tu nombre.";
    if (tipo === "comercial" && !datos.organizacion?.trim()) nuevos.organizacion = "Indica tu empresa u organización.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.email || "")) nuevos.email = "Escribe un correo electrónico válido.";
    if (tipo === "embajador" && (datos.perfil || "").trim().length < 10) nuevos.perfil = "Cuéntanos brevemente quién eres (al menos 10 caracteres).";
    if (!datos.mensaje?.trim() || datos.mensaje.trim().length < 10) nuevos.mensaje = tipo === "embajador" ? "Cuéntanos cómo te gustaría colaborar (al menos 10 caracteres)." : "Cuéntanos algo más (al menos 10 caracteres).";
    if (!f.get("consentimiento")) nuevos.consentimiento = "Necesitamos tu consentimiento para poder responderte.";
    setErrores(nuevos);
    if (Object.keys(nuevos).length) {
      document.getElementById(`campo-${Object.keys(nuevos)[0]}`)?.focus();
      return;
    }

    setEstado("enviando");
    setMensajeError("");
    try {
      const r = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...datos, tipo, consentimiento: true, abiertoHace: Date.now() - abierto.current }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) setEstado("enviado");
      else if (j.error === "NO_CONFIGURADO") setEstado("sinConfigurar");
      else {
        setMensajeError(j.mensaje || "No hemos podido enviar el mensaje. Inténtalo de nuevo en unos minutos.");
        setEstado("error");
      }
    } catch {
      setMensajeError("No hemos podido conectar. Revisa tu conexión e inténtalo de nuevo.");
      setEstado("error");
    }
  };

  if (estado === "enviado") {
    return (
      <div role="status" className="rounded-xl border border-salvia bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-salvia" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-semibold">Mensaje enviado</h2>
        <p className="mt-3">Gracias. Te responderemos desde {correoDestino} lo antes posible.</p>
      </div>
    );
  }

  const MensajeError = ({ id }) =>
    errores[id] ? (
      <p id={`error-${id}`} className="mt-1.5 text-sm font-medium text-[#8A2A2A]">
        {errores[id]}
      </p>
    ) : null;
  const aria = (id) => ({ "aria-invalid": errores[id] ? true : undefined, "aria-describedby": errores[id] ? `error-${id}` : undefined });

  return (
    <form onSubmit={enviar} noValidate className="rounded-xl border border-petroleo/10 bg-white p-6 sm:p-8">
      <fieldset hidden={fijo}>
        <legend className="text-sm font-semibold text-petroleo">¿Qué tipo de consulta es?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            ["comercial", "Comercial", "Demostraciones, propuestas y colaboración"],
            ["general", "General", "Información, prensa y otras consultas"],
            ["embajador", "Embajador o colaborador", "Quiero contribuir a dar a conocer Aldaria"],
          ].map(([valor, titulo, texto]) => (
            <label
              key={valor}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition ${
                tipo === valor ? "border-petroleo bg-petroleo/5" : "border-petroleo/20 hover:border-petroleo/50"
              }`}
            >
              <input type="radio" name="tipo" value={valor} checked={tipo === valor} onChange={() => setTipo(valor)} className="mt-1 h-4 w-4 accent-[#142B35]" />
              <span>
                <span className="block font-semibold text-petroleo">{titulo}</span>
                <span className="block text-sm">{texto}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-petroleo">
          Nombre
          <input id="campo-nombre" name="nombre" autoComplete="name" required maxLength={100} className={CAMPO} {...aria("nombre")} />
          <MensajeError id="nombre" />
        </label>
        <label className="block text-sm font-semibold text-petroleo">
          Empresa u organización{tipo !== "comercial" && <span className="font-normal"> (opcional)</span>}
          <input id="campo-organizacion" name="organizacion" autoComplete="organization" maxLength={120} className={CAMPO} {...aria("organizacion")} />
          <MensajeError id="organizacion" />
        </label>
        <label className="block text-sm font-semibold text-petroleo">
          Correo electrónico
          <input id="campo-email" name="email" type="email" autoComplete="email" required maxLength={160} className={CAMPO} {...aria("email")} />
          <MensajeError id="email" />
        </label>
        <label className="block text-sm font-semibold text-petroleo">
          Teléfono <span className="font-normal">(opcional)</span>
          <input id="campo-telefono" name="telefono" type="tel" autoComplete="tel" maxLength={30} className={CAMPO} />
        </label>
      </div>

      {tipo === "embajador" && (
        <label className="mt-5 block text-sm font-semibold text-petroleo">
          ¿Quién eres?
          <textarea id="campo-perfil" name="perfil" rows={3} required maxLength={1000} className={CAMPO} {...aria("perfil")} />
          <MensajeError id="perfil" />
        </label>
      )}

      {tipo !== "embajador" && (
      <label className="mt-5 block text-sm font-semibold text-petroleo">
        Tipo de evento <span className="font-normal">(opcional)</span>
        <select id="campo-evento" name="tipoEvento" defaultValue="" className={CAMPO}>
          <option value="">Selecciona una opción</option>
          {TIPOS_EVENTO.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      )}

      <label className="mt-5 block text-sm font-semibold text-petroleo">
        {tipo === "embajador" ? "¿Cómo te gustaría colaborar?" : "Mensaje"}
        <textarea id="campo-mensaje" name="mensaje" rows={5} required maxLength={2000} className={CAMPO} {...aria("mensaje")} />
        <MensajeError id="mensaje" />
      </label>

      {/* Campo trampa contra bots: las personas no lo ven ni lo rellenan */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          No rellenar
          <input name="sitioWeb" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm">
          <input id="campo-consentimiento" name="consentimiento" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#142B35]" {...aria("consentimiento")} />
          <span>
            He leído la{" "}
            <Link href="/privacidad" className="font-semibold text-petroleo underline underline-offset-4">
              política de privacidad
            </Link>{" "}
            y acepto que Aldaria trate mis datos para {FINALIDAD[tipo]}.
          </span>
        </label>
        <MensajeError id="consentimiento" />
        <div className="mt-4 rounded-md bg-marfil p-4 text-xs leading-relaxed text-carbon" aria-label="Información básica sobre protección de datos">
          <p>
            <strong>Información básica sobre protección de datos.</strong> <strong>Responsable:</strong> {SITE.legal.razonSocial || SITE.nombre}. <strong>Finalidad:</strong> {FINALIDAD[tipo]}. <strong>Legitimación:</strong> tu consentimiento. <strong>Destinatarios:</strong> Vercel (alojamiento) y Resend (envío de correo), como encargados del tratamiento; no se ceden datos a otros terceros salvo obligación legal. <strong>Derechos:</strong> acceso, rectificación, supresión, oposición, limitación y portabilidad, en {SITE.emailGeneral}, y reclamación ante la AEPD. <strong>Más información:</strong>{" "}
            <Link href="/privacidad" className="font-semibold text-petroleo underline underline-offset-4">
              política de privacidad
            </Link>
            .
          </p>
        </div>
      </div>

      {estado === "error" && (
        <p role="alert" className="mt-5 rounded-md bg-[#8A2A2A]/10 p-4 text-sm font-medium text-[#6E1F1F]">
          {mensajeError}
        </p>
      )}
      {estado === "sinConfigurar" && (
        <p role="alert" className="mt-5 rounded-md bg-champagne/30 p-4 text-sm text-petroleo">
          El envío desde la web todavía no está activado. Puedes escribirnos directamente a{" "}
          <a className="font-semibold underline underline-offset-4" href={`mailto:${correoDestino}`}>
            {correoDestino}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-petroleo px-6 py-3 text-sm font-semibold tracking-wide text-marfil transition hover:bg-petroleo-600 disabled:opacity-60 sm:w-auto"
      >
        {estado === "enviando" ? "Enviando..." : tipo === "comercial" ? "Solicitar una demostración" : tipo === "embajador" ? "Quiero ser embajador" : "Enviar consulta"}
      </button>
      <p className="mt-4 text-xs">
        {tipo === "embajador" ? `Tu solicitud se recibirá en ${correoDestino}, con un asunto propio de embajadores.` : `Tu mensaje se enviará a ${correoDestino}.`}
      </p>
    </form>
  );
}
