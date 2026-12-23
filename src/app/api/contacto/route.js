import { NextResponse } from "next/server";
import { SITE } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Límite sencillo por IP (en memoria: suficiente contra abusos básicos; para más protección,
   añadir un servicio externo como Cloudflare Turnstile o Upstash). */
const VENTANA_MS = 60 * 60 * 1000;
const MAX_ENVIOS = 5;
const registro = new Map();

function limitado(ip) {
  const ahora = Date.now();
  const lista = (registro.get(ip) || []).filter((t) => ahora - t < VENTANA_MS);
  if (lista.length >= MAX_ENVIOS) {
    registro.set(ip, lista);
    return true;
  }
  lista.push(ahora);
  registro.set(ip, lista);
  if (registro.size > 5000) registro.clear();
  return false;
}

const limpiar = (v, max) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
const unaLinea = (v, max) => limpiar(v, max).replace(/[\r\n]+/g, " ");
const escapar = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(peticion) {
  let c;
  try {
    c = await peticion.json();
  } catch {
    return NextResponse.json({ error: "DATOS", mensaje: "Datos no válidos." }, { status: 400 });
  }

  /* Anti-spam: campo trampa relleno o formulario enviado en menos de 3 segundos. Se responde "ok" a los bots. */
  if (c.sitioWeb) return NextResponse.json({ ok: true });
  if (typeof c.abiertoHace === "number" && c.abiertoHace < 3000) {
    return NextResponse.json({ error: "RAPIDO", mensaje: "Has enviado el formulario demasiado rápido. Inténtalo de nuevo." }, { status: 429 });
  }

  const ip = (peticion.headers.get("x-forwarded-for") || "desconocida").split(",")[0].trim();
  if (limitado(ip)) {
    return NextResponse.json({ error: "LIMITE", mensaje: "Has enviado varios mensajes seguidos. Inténtalo más tarde." }, { status: 429 });
  }

  const tipo = ["general", "embajador"].includes(c.tipo) ? c.tipo : "comercial";
  const d = {
    nombre: unaLinea(c.nombre, 100),
    organizacion: unaLinea(c.organizacion, 120),
    email: unaLinea(c.email, 160),
    telefono: unaLinea(c.telefono, 30),
    tipoEvento: unaLinea(c.tipoEvento, 60),
    mensaje: limpiar(c.mensaje, 2000),
    perfil: limpiar(c.perfil, 1000),
  };
  if (!d.nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) || d.mensaje.length < 10 || c.consentimiento !== true) {
    return NextResponse.json({ error: "DATOS", mensaje: "Revisa los campos del formulario." }, { status: 400 });
  }
  if (tipo === "comercial" && !d.organizacion) {
    return NextResponse.json({ error: "DATOS", mensaje: "Indica tu empresa u organización." }, { status: 400 });
  }

  if (tipo === "embajador" && d.perfil.length < 10) {
    return NextResponse.json({ error: "DATOS", mensaje: "Cuéntanos brevemente quién eres." }, { status: 400 });
  }

  const clave = process.env.RESEND_API_KEY;
  const remitente = process.env.CONTACTO_REMITENTE;
  if (!clave || !remitente) {
    return NextResponse.json({ error: "NO_CONFIGURADO" }, { status: 503 });
  }

  /* El destinatario lo decide el servidor, nunca el navegador */
  const destino = tipo === "comercial" ? SITE.emailComercial : tipo === "embajador" ? SITE.emailEmbajadores || SITE.emailGeneral : SITE.emailGeneral;
  const NOMBRE = { comercial: "Solicitud comercial", general: "Consulta general", embajador: "Solicitud de embajador" };
  const filas = [
    ["Tipo de consulta", NOMBRE[tipo]],
    ["Nombre", d.nombre],
    ["Empresa u organización", d.organizacion || "-"],
    ["Correo", d.email],
    ["Teléfono", d.telefono || "-"],
    ["Tipo de evento", d.tipoEvento || "-"],
    ...(tipo === "embajador" ? [["Quién es", d.perfil]] : []),
  ];
  const html =
    `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">` +
    filas.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapar(v)}</td></tr>`).join("") +
    `</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapar(d.mensaje)}</p>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: remitente,
        to: [destino],
        reply_to: d.email,
        subject: `[Web] ${NOMBRE[tipo]} de ${d.nombre}`.slice(0, 150),
        html,
        text: filas.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${d.mensaje}`,
      }),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "ENVIO", mensaje: "No hemos podido enviar el mensaje. Inténtalo de nuevo en unos minutos." }, { status: 502 });
  }
}
