import "./globals.css";
import Cabecera from "@/components/Cabecera";
import Pie from "@/components/Pie";
import { SITE } from "@/content/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Aldaria | Gestión inteligente de eventos",
    template: "%s | Aldaria",
  },
  description:
    "Aldaria es una plataforma tecnológica para la gestión integral de ferias, festivales y eventos: accesos, aforo, restauración, pedidos, pagos, mapas y comunicación en un único entorno.",
  applicationName: "Aldaria",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Aldaria",
    url: SITE.url,
    title: "Aldaria | Gestión inteligente de eventos",
    description: "Todos los servicios de tu evento. Conectados en una plataforma.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aldaria, gestión inteligente de eventos" }],
  },
  twitter: { card: "summary_large_image", title: "Aldaria | Gestión inteligente de eventos", images: ["/og.png"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#142B35",
  width: "device-width",
  initialScale: 1,
};

const organizacion = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aldaria",
  url: SITE.url,
  logo: `${SITE.url}/icon.svg`,
  slogan: SITE.eslogan,
  description:
    "Compañía tecnológica que desarrolla soluciones digitales para la gestión integral de ferias, festivales y eventos.",
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", email: SITE.emailComercial, availableLanguage: "es" },
    { "@type": "ContactPoint", contactType: "customer support", email: SITE.emailGeneral, availableLanguage: "es" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <noscript>
          <style>{`.revela{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizacion) }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Cabecera />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Pie />
      </body>
    </html>
  );
}
