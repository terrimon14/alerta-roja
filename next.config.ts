import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Las antiguas páginas por capítulo ahora son anclas del reportaje continuo.
  async redirects() {
    return [
      { source: "/reportaje/la-verdad-oculta", destination: "/reportaje#introduccion", permanent: false },
      { source: "/reportaje/desde-adentro", destination: "/reportaje#mas-alla-de-la-tarifa", permanent: false },
      { source: "/reportaje/la-voz-de-quienes-piden", destination: "/reportaje#lo-que-viven-los-consumidores", permanent: false },
      { source: "/reportaje/detras-del-casco", destination: "/reportaje#trabajar-sobre-dos-ruedas", permanent: false },
      { source: "/reportaje/radiografia-del-cobro", destination: "/reportaje#contexto-laboral", permanent: false },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
