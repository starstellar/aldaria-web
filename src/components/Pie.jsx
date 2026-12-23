import Link from "next/link";
import Logo from "./Logo";
import { NAVEGACION, SITE } from "@/content/site";

export default function Pie() {
  return (
    <footer className="sobre-petroleo bg-petroleo text-marfil/85">
      <div className="contenedor grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo fondo="oscuro" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {SITE.eslogan} Tecnología que conecta espacios, personas y servicios.
          </p>
        </div>

        <nav aria-label="Secciones">
          <p className="sobre text-champagne">Aldaria</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...NAVEGACION, { href: "/solicitar-demostracion", texto: "Solicitar una demostración" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-champagne">
                  {n.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="sobre text-champagne">Contacto</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              Comercial:{" "}
              <a className="underline decoration-champagne/50 underline-offset-4 hover:text-champagne" href={`mailto:${SITE.emailComercial}`}>
                {SITE.emailComercial}
              </a>
            </li>
            <li>
              General:{" "}
              <a className="underline decoration-champagne/50 underline-offset-4 hover:text-champagne" href={`mailto:${SITE.emailGeneral}`}>
                {SITE.emailGeneral}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-marfil/10">
        <div className="contenedor flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Aldaria. Todos los derechos reservados.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/aviso-legal" className="hover:text-champagne">Aviso legal</Link></li>
            <li><Link href="/privacidad" className="hover:text-champagne">Política de privacidad</Link></li>
            <li><Link href="/cookies" className="hover:text-champagne">Política de cookies</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
