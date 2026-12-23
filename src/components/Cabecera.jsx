"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Boton from "./Boton";
import { NAVEGACION } from "@/content/site";

export default function Cabecera() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);

  useEffect(() => setAbierto(false), [ruta]);
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    const tecla = (e) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  const enlace = (href) =>
    `rounded px-1 py-2 text-sm font-medium transition-colors hover:text-champagne ${
      ruta === href ? "text-champagne" : "text-marfil"
    }`;

  return (
    <header className="sobre-petroleo sticky top-0 z-50 border-b border-champagne/20 bg-petroleo">
      <a
        href="#contenido"
        className="sr-only z-50 rounded bg-champagne px-4 py-2 font-semibold text-petroleo focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        Saltar al contenido
      </a>
      <div className="contenedor flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Aldaria, ir al inicio" className="rounded">
          <Logo fondo="oscuro" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-4 xl:flex xl:gap-4">
          {NAVEGACION.map((n) => (
            <Link key={n.href} href={n.href} className={enlace(n.href)} aria-current={ruta === n.href ? "page" : undefined}>
              {n.texto}
            </Link>
          ))}
          <Link href="/contacto" className={enlace("/contacto")} aria-current={ruta === "/contacto" ? "page" : undefined}>
            Contacto
          </Link>
          <Boton href="/contacto?tipo=comercial" variante="dorado" className="!min-h-[42px] !whitespace-nowrap !px-4 !py-2">
            Solicitar demostración
          </Boton>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded text-marfil xl:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto((a) => !a)}
        >
          {abierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Principal"
          className="absolute inset-x-0 top-[72px] h-[calc(100dvh-72px)] overflow-y-auto border-t border-champagne/20 bg-petroleo xl:hidden"
        >
          <div className="contenedor flex flex-col py-6">
            {[...NAVEGACION, { href: "/contacto", texto: "Contacto" }].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={ruta === n.href ? "page" : undefined}
                className="border-b border-marfil/10 py-4 font-titulo text-lg font-medium text-marfil"
              >
                {n.texto}
              </Link>
            ))}
            <Boton href="/contacto?tipo=comercial" variante="dorado" className="mt-8">
              Solicitar una demostración
            </Boton>
          </div>
        </nav>
      )}
    </header>
  );
}
