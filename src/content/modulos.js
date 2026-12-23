/* FUENTE ÚNICA DE CONTENIDO DE PRODUCTO. Brand Book v1.1, apartados 4 y 5.
   - Estados: solo los declarados en el Brand Book. «estado: null» = capacidad descrita SIN estado declarado
     (no se muestra etiqueta; no se afirma que esté disponible, en desarrollo ni prevista).
   - Offline: solo el acceso al mapa del recinto y al carné digital de socios llevan `offline: true`.
   - No añadir estados ni marcar offline otras capacidades sin verificación explícita. */
export const ESTADOS = {
  disponible: { etiqueta: "Disponible", descripcion: "Ya se puede utilizar." },
  desarrollo: { etiqueta: "En desarrollo", descripcion: "Se está desarrollando." },
  prevista: { etiqueta: "Prevista", descripcion: "Prevista, sin fecha comprometida." },
};

export const CAPACIDADES = {
  /* Con estado declarado */
  "mapa-recinto": { texto: "Acceso al mapa del recinto", estado: "disponible" },
  "mapa-offline": { texto: "Acceso al mapa del recinto sin conexión", estado: "disponible", offline: true },
  "pagos-bancarios": { texto: "Pagos bancarios integrados", estado: "disponible" },
  "qr-entradas": { texto: "Control de entradas mediante QR", estado: "disponible" },
  "qr-salidas": { texto: "Control de salidas mediante QR", estado: "disponible" },
  "avisos-socios": { texto: "Avisos personalizables a los socios", estado: "disponible" },
  "carne-digital": { texto: "Acceso al carné digital de socios", estado: "disponible" },
  "carne-offline": { texto: "Acceso al carné digital de socios sin conexión", estado: "disponible", offline: true },
  "pedidos-app": { texto: "Pedidos desde la aplicación", estado: "disponible" },
  invitaciones: { texto: "Lanzamiento de invitaciones personalizadas", estado: "desarrollo" },
  "carne-wallet": { texto: "Conexión del carné digital con Wallet", estado: "prevista" },
  /* Descritas en el Brand Book, sin estado declarado */
  usuarios: { texto: "Gestión de usuarios y permisos", estado: null },
  supervision: { texto: "Supervisión de actividad", estado: null },
  socios: { texto: "Gestión de socios", estado: null },
  "pedidos-recepcion": { texto: "Recepción y gestión de pedidos", estado: null },
  "pedidos-preparacion": { texto: "Organización de la preparación", estado: null },
  "pedidos-seguimiento": { texto: "Seguimiento de pedidos", estado: null },
  "servicio-coordinacion": { texto: "Coordinación del servicio", estado: null },
  "accesos-registro": { texto: "Registro de actividad de accesos", estado: null },
  "aforo-seguimiento": { texto: "Registro y seguimiento del aforo", estado: null },
  "aforo-tiempo-real": { texto: "Visualización del aforo en tiempo real", estado: null },
  "accesos-identificacion": { texto: "Identificación y validación de usuarios", estado: null },
  transacciones: { texto: "Gestión de transacciones", estado: null },
  "pagos-historial": { texto: "Historial de pagos", estado: null },
  "pagos-info": { texto: "Información económica", estado: null },
  conciliacion: { texto: "Conciliación de operaciones", estado: null },
  "mapa-localizacion": { texto: "Localización de espacios y servicios", estado: null },
  "mapa-orientacion": { texto: "Orientación dentro del recinto", estado: null },
  notificaciones: { texto: "Notificaciones", estado: null },
  "comunicacion-usuarios": { texto: "Comunicación con usuarios y participantes", estado: null },
};

const DEFINICION = [
  {
    id: "gestion",
    nombre: "Gestión",
    icono: "LayoutDashboard",
    resumen: "Administración y supervisión de la actividad del evento desde un único entorno.",
    reto: "La información y las tareas están dispersas y cuesta supervisar la actividad.",
    aporta: "Control centralizado y visión global del evento.",
    nota: "La asignación de las invitaciones personalizadas y de la conexión con Wallet a este módulo es orientativa hasta confirmar el producto.",
    funciones: ["usuarios", "supervision", "socios", "carne-digital", "carne-offline", "carne-wallet", "avisos-socios", "invitaciones"],
  },
  {
    id: "restauracion",
    nombre: "Restauración",
    icono: "UtensilsCrossed",
    resumen: "Gestión de pedidos y coordinación de los servicios de restauración.",
    reto: "Se producen cuellos de botella durante los picos de alta demanda y resulta difícil coordinar el servicio.",
    aporta: "Pedidos organizados, seguimiento y mejor coordinación del servicio.",
    funciones: ["pedidos-app", "pedidos-recepcion", "pedidos-preparacion", "pedidos-seguimiento", "servicio-coordinacion"],
  },
  {
    id: "accesos",
    nombre: "Accesos",
    icono: "ScanLine",
    resumen: "Control digital de entradas y salidas mediante tecnología QR.",
    reto: "El control manual dificulta validar entradas y conocer la ocupación.",
    aporta: "Validación digital de entradas y salidas mediante QR.",
    nota: "Las entradas y las salidas mediante QR están disponibles. El registro, el seguimiento y la visualización en tiempo real del aforo son capacidades distintas y no tienen un estado declarado.",
    funciones: ["qr-entradas", "qr-salidas", "accesos-registro", "aforo-seguimiento", "aforo-tiempo-real", "accesos-identificacion"],
  },
  {
    id: "pagos",
    nombre: "Pagos",
    icono: "CreditCard",
    resumen: "Gestión económica de pedidos y servicios.",
    reto: "Las operaciones económicas están fragmentadas y cuesta conciliarlas.",
    aporta: "Pagos centralizados, historial y mayor trazabilidad. Reduce la fricción en la venta.",
    funciones: ["pagos-bancarios", "transacciones", "pagos-historial", "pagos-info", "conciliacion"],
  },
  {
    id: "mapas",
    nombre: "Mapas",
    icono: "MapPinned",
    resumen: "Orientación y movilidad dentro del recinto.",
    reto: "Los asistentes tienen dificultades para orientarse y localizar servicios.",
    aporta: "Orientación, localización y navegación dentro del recinto.",
    funciones: ["mapa-recinto", "mapa-offline", "mapa-localizacion", "mapa-orientacion"],
  },
  {
    id: "comunicacion",
    nombre: "Comunicación",
    icono: "BellRing",
    resumen: "Avisos y notificaciones entre organización, equipos y participantes.",
    reto: "Los avisos llegan por distintos canales y no siempre a las personas adecuadas.",
    aporta: "Comunicación centralizada y notificaciones segmentadas.",
    funciones: ["avisos-socios", "notificaciones", "comunicacion-usuarios"],
  },
];

/* Cada módulo con sus capacidades ya resueltas (una capacidad se declara una sola vez y se referencia por id). */
export const MODULOS = DEFINICION.map((m) => ({
  ...m,
  funciones: m.funciones.map((id) => ({ id, ...CAPACIDADES[id] })),
}));

/* Textos obligatorios del Brand Book, literales. */
export const MENSAJES = {
  evolucion: "Aldaria evoluciona por módulos. Su implantación se adapta a las necesidades de cada evento y a la disponibilidad de las funcionalidades.",
  tamanoEvento: "Cada evento tiene sus propias necesidades. Cuéntanos qué estás organizando y estudiaremos cómo puede ayudarte Aldaria, sea cual sea su tamaño y sin compromiso.",
};

export const PERFILES = [
  {
    nombre: "Administrador de caseta",
    texto: "Supervisa la actividad, los socios, los avisos y los pedidos.",
    icono: "ClipboardList",
  },
  {
    nombre: "Equipo de restauración",
    texto: "Recibe y gestiona los pedidos y coordina el servicio.",
    icono: "ChefHat",
  },
  {
    nombre: "Equipo de seguridad",
    texto: "Valida entradas y salidas mediante QR.",
    icono: "ShieldCheck",
  },
  {
    nombre: "Feriante",
    texto: "Consulta el mapa, realiza pedidos, accede a su carné digital y recibe avisos.",
    icono: "Store",
  },
];

export const SECTORES = [
  {
    id: "ferias",
    nombre: "Ferias",
    icono: "Landmark",
    texto: "Recintos con muchos espacios, equipos y flujos de personas que necesitan coordinarse.",
    necesidades: ["Control de entradas y salidas mediante QR", "Orientación dentro del recinto", "Coordinación entre organización, restauración y seguridad"],
  },
  {
    id: "festivales",
    nombre: "Festivales",
    icono: "Music4",
    texto: "Grandes afluencias en pocas horas, con picos de demanda en accesos y restauración.",
    necesidades: ["Control de entradas y salidas mediante QR", "Pedidos organizados en puntos de servicio", "Avisos a los participantes"],
  },
  {
    id: "corporativos",
    nombre: "Eventos corporativos",
    icono: "Briefcase",
    texto: "Congresos, convenciones y encuentros donde el control de asistentes y la comunicación son clave.",
    necesidades: ["Control de accesos mediante QR", "Comunicación con asistentes y equipos", "Información centralizada para la organización"],
  },
  {
    id: "recintos",
    nombre: "Recintos y espacios de eventos",
    icono: "Building2",
    texto: "Espacios que acogen eventos de distinta naturaleza y necesitan una operativa común y repetible.",
    necesidades: ["Una plataforma reutilizable entre eventos", "Gestión de usuarios y socios", "Visión unificada de la actividad"],
  },
  {
    id: "populares",
    nombre: "Fiestas populares",
    icono: "Users",
    texto: "Celebraciones con muchos participantes, colaboradores y servicios que se organizan a menudo de forma manual.",
    necesidades: ["Digitalizar accesos y carné de socios", "Simplificar pedidos y avisos", "Reducir tareas manuales de los equipos"],
  },
  {
    id: "otros",
    nombre: "Otros eventos",
    icono: "ClipboardList",
    texto: "Cualquier evento con necesidades de coordinación y gestión. La solución se estudia según cada caso.",
    necesidades: ["Coordinación entre equipos y servicios", "Información centralizada", "Comunicación con los participantes"],
  },
];
