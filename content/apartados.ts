import { AUDIOVISUAL_PUBLICADO } from "./medios";

/**
 * Los cinco apartados de «El peso de la mochila», en el orden definitivo del equipo.
 * El menú principal, las bandas de apartado y la navegación entre apartados salen de aquí.
 *
 * `ancla`: id de la sección equivalente en la portada (para marcar el menú al desplazarse).
 */
export type Apartado = {
  numero: number;
  titulo: string;
  categoria: string;
  href: string;
  ancla?: string;
};

export const apartados: Apartado[] = [
  { numero: 1, titulo: "La verdad oculta de un delivery", categoria: "Reportaje escrito", href: "/reportaje", ancla: "reportaje" },
  { numero: 2, titulo: "Desde dentro del trabajo del delivery", categoria: "Testimonio del infiltrado", href: "/desde-adentro", ancla: "desde-adentro" },
  { numero: 3, titulo: "La voz de quienes piden", categoria: "Testimonios de clientes", href: "/podcast", ancla: "podcast" },
  { numero: 4, titulo: "Detrás del casco", categoria: "Entrevista", href: "/entrevista", ancla: "entrevista" },
  { numero: 5, titulo: "Radiografía del cobro", categoria: "Diagrama", href: "/radiografia-del-cobro", ancla: "radiografia" },
];

/** Secciones complementarias: siguen disponibles fuera de los cinco apartados. */
export const complementarias = [
  { href: "/informacion", etiqueta: "Información" },
  // Reportaje audiovisual: oculto mientras AUDIOVISUAL_PUBLICADO sea false (content/medios.ts)
  ...(AUDIOVISUAL_PUBLICADO ? [{ href: "/audiovisual", etiqueta: "Reportaje audiovisual" }] : []),
  { href: "/equipo", etiqueta: "Equipo de investigación" },
  { href: "/glosario", etiqueta: "Glosario" },
];

export function getApartado(href: string): Apartado {
  const a = apartados.find((x) => x.href === href);
  if (!a) throw new Error(`Apartado inexistente: ${href}`);
  return a;
}

export const n2 = (n: number) => String(n).padStart(2, "0");
