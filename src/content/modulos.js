/* Estado de cada capacidad. El Brand Book exige distinguir entre disponible, en desarrollo y prevista.
   REVISAR antes de publicar: nada se marca «disponible» hasta que esté implementado y verificado. */
export const ESTADOS = {
  disponible: { etiqueta: "Disponible", descripcion: "Implementada y verificada." },
  desarrollo: { etiqueta: "En desarrollo", descripcion: "Se está construyendo o validando." },
  prevista: { etiqueta: "Prevista", descripcion: "En la hoja de ruta, sin fecha comprometida." },
};

export const MODULOS = [
  {
    id: "gestion",
    nombre: "Gestión",
    icono: "LayoutDashboard",
    resumen: "Administración y supervisión de la actividad del evento desde un único panel.",
    problema: "La información de un evento está repartida entre hojas de cálculo, mensajes y llamadas, y nadie ve el conjunto.",
    beneficio: "Una visión centralizada de aforo, actividad, usuarios y permisos para decidir con datos y coordinar mejor.",
    funciones: [
      { texto: "Control de aforo", estado: "desarrollo" },
      { texto: "Gestión de socios e invitados", estado: "desarrollo" },
      { texto: "Supervisión de pedidos", estado: "desarrollo" },
      { texto: "Gestión de usuarios y permisos", estado: "desarrollo" },
      { texto: "Monitorización de actividad", estado: "prevista" },
    ],
  },
  {
    id: "restauracion",
    nombre: "Restauración",
    icono: "UtensilsCrossed",
    resumen: "Menús, pedidos y preparación para equipos de catering y restauración.",
    problema: "Los pedidos se toman a voz o en papel, se acumulan en barra y el cliente no sabe cuándo estará listo su pedido.",
    beneficio: "Pedidos organizados y un servicio más eficiente, con aviso de recogida para quien pide.",
    funciones: [
      { texto: "Gestión de menús, precios y disponibilidad", estado: "desarrollo" },
      { texto: "Recepción y gestión de preparación de pedidos", estado: "desarrollo" },
      { texto: "Avisos de recogida", estado: "desarrollo" },
      { texto: "Promociones temporales", estado: "prevista" },
      { texto: "Estadísticas de ventas", estado: "prevista" },
    ],
  },
  {
    id: "accesos",
    nombre: "Accesos",
    icono: "ScanLine",
    resumen: "Credenciales QR y control de entradas, salidas y aforo.",
    problema: "Controlar quién entra y sale, y cuánta gente hay dentro, depende de listas en papel y del recuento manual.",
    beneficio: "Control de accesos y aforo desde un único entorno, con registro de cada movimiento.",
    funciones: [
      { texto: "Credenciales QR", estado: "desarrollo" },
      { texto: "Validación de accesos y control de entradas y salidas", estado: "desarrollo" },
      { texto: "Registro de actividad y monitorización del aforo", estado: "desarrollo" },
      { texto: "Gestión de invitaciones", estado: "prevista" },
    ],
  },
  {
    id: "pagos",
    nombre: "Pagos",
    icono: "CreditCard",
    resumen: "Gestión económica de pedidos y servicios.",
    problema: "Cobrar, conciliar y liquidar entre varios agentes es lento y propenso a errores.",
    beneficio: "Transacciones e historial en un mismo lugar, con precios de catering siempre separados de cualquier tarifa tecnológica.",
    funciones: [
      { texto: "Pagos digitales", estado: "prevista" },
      { texto: "Historial de pedidos y gestión de transacciones", estado: "desarrollo" },
      { texto: "Conciliación y liquidaciones", estado: "prevista" },
      { texto: "Informes económicos", estado: "prevista" },
    ],
  },
  {
    id: "mapas",
    nombre: "Mapas",
    icono: "MapPinned",
    resumen: "Orientación y movilidad dentro del recinto.",
    problema: "En un recinto grande, encontrar un espacio concreto o llegar hasta él es una tarea que consume tiempo.",
    beneficio: "Mapa interactivo con localización de espacios, favoritos y rutas, pensado también para zonas con poca cobertura.",
    funciones: [
      { texto: "Mapa interactivo y localización de espacios", estado: "desarrollo" },
      { texto: "Navegación entre ubicaciones y rutas", estado: "desarrollo" },
      { texto: "Favoritos", estado: "desarrollo" },
      { texto: "Consulta de mapas sin conexión", estado: "desarrollo" },
    ],
  },
  {
    id: "comunicacion",
    nombre: "Comunicación",
    icono: "BellRing",
    resumen: "Avisos y notificaciones entre organización, equipos y participantes.",
    problema: "Los avisos importantes llegan tarde o por canales distintos, y no se sabe quién los ha visto.",
    beneficio: "Mensajes dirigidos a cada perfil, desde avisos generales hasta alertas operativas.",
    funciones: [
      { texto: "Avisos generales y comunicaciones administrativas", estado: "desarrollo" },
      { texto: "Notificaciones de pedidos", estado: "desarrollo" },
      { texto: "Alertas operativas", estado: "prevista" },
      { texto: "Promociones", estado: "prevista" },
    ],
  },
];

export const PERFILES = [
  {
    nombre: "Administrador de caseta",
    texto: "Controla la actividad, el aforo, las invitaciones, los avisos y los pedidos.",
    icono: "ClipboardList",
  },
  {
    nombre: "Equipo de restauración",
    texto: "Gestiona los menús, los pedidos, la preparación y la entrega.",
    icono: "ChefHat",
  },
  {
    nombre: "Equipo de seguridad",
    texto: "Controla accesos, valida credenciales y supervisa entradas.",
    icono: "ShieldCheck",
  },
  {
    nombre: "Feriante",
    texto: "Consulta mapas, realiza pedidos, recibe comunicaciones y gestiona sus invitaciones.",
    icono: "Store",
  },
];

export const SECTORES = [
  {
    id: "ferias",
    nombre: "Ferias",
    icono: "Landmark",
    texto: "Recintos con muchos espacios, equipos y flujos de personas que necesitan coordinarse. Es el punto de partida de Aldaria, con foco inicial en las ferias y eventos tradicionales de Andalucía.",
    necesidades: ["Control de acceso y aforo por espacio", "Orientación dentro del recinto", "Coordinación entre organización, restauración y seguridad"],
  },
  {
    id: "festivales",
    nombre: "Festivales",
    icono: "Music4",
    texto: "Grandes afluencias en pocas horas, con picos de demanda en accesos y restauración.",
    necesidades: ["Gestión de credenciales y entradas", "Pedidos organizados en puntos de servicio", "Avisos operativos en tiempo real"],
  },
  {
    id: "corporativos",
    nombre: "Eventos corporativos",
    icono: "Briefcase",
    texto: "Congresos, convenciones y encuentros donde el control de asistentes y la comunicación son clave.",
    necesidades: ["Acreditaciones y control de acceso", "Comunicación con asistentes y equipos", "Información centralizada para la organización"],
  },
  {
    id: "recintos",
    nombre: "Recintos y espacios de eventos",
    icono: "Building2",
    texto: "Espacios que acogen eventos de distinta naturaleza y necesitan una operativa común y repetible.",
    necesidades: ["Una plataforma reutilizable entre eventos", "Gestión de usuarios y permisos por perfil", "Visión unificada de la actividad"],
  },
  {
    id: "populares",
    nombre: "Fiestas populares",
    icono: "Users",
    texto: "Celebraciones con muchos participantes, colaboradores y servicios que se organizan a menudo de forma manual.",
    necesidades: ["Digitalizar invitaciones y accesos", "Simplificar pedidos y avisos", "Reducir tareas manuales de los equipos"],
  },
];
