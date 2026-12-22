import {
  ArrowRight, BellRing, Briefcase, Building2, ChefHat, Check, ClipboardList, CreditCard, Landmark,
  LayoutDashboard, MapPinned, Music4, ScanLine, ShieldCheck, Store, UtensilsCrossed, Users,
} from "lucide-react";

/* Solo se incluyen los iconos que se usan, para no cargar la librería entera */
const ICONOS = {
  ArrowRight, BellRing, Briefcase, Building2, ChefHat, Check, ClipboardList, CreditCard, Landmark,
  LayoutDashboard, MapPinned, Music4, ScanLine, ShieldCheck, Store, UtensilsCrossed, Users,
};

export default function Icono({ nombre, className = "h-5 w-5", strokeWidth = 1.6, ...resto }) {
  const Componente = ICONOS[nombre];
  if (!Componente) return null;
  return <Componente className={className} strokeWidth={strokeWidth} aria-hidden="true" {...resto} />;
}
