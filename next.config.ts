import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Las antiguas URL por capítulo llevan a su apartado actual.
  async redirects() {
    return [
      { source: "/reportaje/la-verdad-oculta", destination: "/reportaje", permanent: false },
      { source: "/reportaje/desde-adentro", destination: "/desde-adentro", permanent: false },
      { source: "/reportaje/la-voz-de-quienes-piden", destination: "/podcast", permanent: false },
      { source: "/reportaje/detras-del-casco", destination: "/entrevista", permanent: false },
      { source: "/reportaje/radiografia-del-cobro", destination: "/radiografia-del-cobro", permanent: false },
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
