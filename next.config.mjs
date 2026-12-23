/** @type {import('next').NextConfig} */
const cabeceras = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /* Rutas antiguas fusionadas: redirigen sin 404 (se conserva la query, p. ej. ?tipo=general). */
  async redirects() {
    return [
      { source: "/contacto", destination: "/solicitar-demostracion", permanent: true },
      { source: "/tecnologia", destination: "/soluciones#tecnologia", permanent: true },
      { source: "/embajadores", destination: "/organizaciones#embajadores", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: cabeceras }];
  },
};

export default nextConfig;
