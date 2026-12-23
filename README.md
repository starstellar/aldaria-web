# Aldaria · web corporativa

Next.js 14 (App Router) + Tailwind CSS 3 + lucide-react. Páginas estáticas, SEO listo y tipografías (Montserrat e Inter) alojadas en el propio proyecto.

## Arrancar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Desplegar en Vercel
1. Sube la carpeta a un repositorio de GitHub e impórtalo en Vercel (detecta Next.js solo).
2. En *Settings → Domains* añade `www.aldariasolutions.com` (y redirige el dominio sin `www`).
3. Formulario de contacto: crea una cuenta en https://resend.com, verifica el dominio `aldariasolutions.com` y define en *Settings → Environment Variables*:
   - `RESEND_API_KEY`
   - `CONTACTO_REMITENTE` (por ejemplo `Aldaria <web@aldariasolutions.com>`)
   Sin ellas el formulario no envía y ofrece escribir directamente al correo correspondiente.
   El servidor decide el destinatario: consultas comerciales a comercial@, generales a info@.

## Antes de publicar (pendiente de Aldaria)
- **Datos legales**: rellena `legal` en `src/content/site.js` (razón social, CIF, domicilio, datos registrales). Aparecen en Aviso legal y Privacidad. Los textos legales son una base y conviene que los revise un abogado.
- **Estado de las funcionalidades**: `src/content/modulos.js` marca cada capacidad como `disponible`, `desarrollo` o `prevista`. Nada está en «disponible» a propósito: cámbialo solo cuando esté implementado y verificado.
- **Antispam reforzado** (opcional): el límite por IP es en memoria; para más protección, añade Cloudflare Turnstile o Upstash.
- **Analítica** (opcional): si se añade, usa una respetuosa con la privacidad y actualiza la Política de cookies.
- **Fotografía** editorial de arquitectura/eventos cuando exista material propio (el Brand Book desaconseja stock artificial).

## Estructura
- `src/content/` textos y datos (site, módulos, perfiles, sectores).
- `src/components/` Logo/isotipo, Ecosistema (diagrama del hero), Cabecera, Pie, formulario, etc.
- `src/app/` rutas: `/`, `/empresa`, `/soluciones` (incluye Tecnología en `#tecnologia`), `/sectores`, `/organizaciones` (incluye embajadores en `#embajadores`), `/solicitar-demostracion`, legales, `api/contacto`, `sitemap`, `robots`. Las rutas antiguas `/contacto`, `/tecnologia` y `/embajadores` redirigen (ver `next.config.mjs`).
- `public/og.png` imagen para redes; `src/app/icon.svg` favicon.
