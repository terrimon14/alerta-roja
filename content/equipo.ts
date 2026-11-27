/**
 * ════════════════════════════════════════════════════════════════
 *  EQUIPO DE INVESTIGACIÓN
 * ════════════════════════════════════════════════════════════════
 * Para poner la fotografía real de un integrante:
 *   1. Copia la foto en public/images/equipo/ (por ejemplo «kevin-quispe.jpg»).
 *      Recomendado: retrato vertical, al menos 900 × 1200 px.
 *   2. Escribe la ruta en `foto`:  foto: "/images/equipo/kevin-quispe.jpg",
 * Mientras `foto` sea null se muestra una silueta marcada como «Foto provisional».
 *
 * `funcion` y `bio`: déjalos en null hasta tener el texto aprobado por el equipo.
 * No se publica ningún texto inventado.
 */

export type Integrante = {
  /** Nombre tal como lo entregó el equipo */
  nombre: string;
  foto: string | null;
  /** Encuadre de la foto (object-position), p. ej. "50% 30%" para subir la cara */
  foco?: string;
  funcion: string | null;
  bio: string | null;
};

export const equipo: Integrante[] = [
  { nombre: "Pablo Marquina del Prado", foto: null, funcion: null, bio: null },
  { nombre: "Oscar Rico Toro", foto: null, funcion: null, bio: null },
  { nombre: "Virginia Conde de la Cruz", foto: null, funcion: null, bio: null },
  { nombre: "Liliana Tancara de la Vega", foto: null, funcion: null, bio: null },
  { nombre: "Kevin Quispe", foto: null, funcion: null, bio: null },
  { nombre: "Denis de la Torre", foto: null, funcion: null, bio: null },
  { nombre: "Vania de las Casas", foto: null, funcion: null, bio: null },
  { nombre: "Lino Betancourt", foto: null, funcion: null, bio: null },
  { nombre: "Ana Canaviri", foto: null, funcion: null, bio: null },
  { nombre: "Ricardo Agapito", foto: null, funcion: null, bio: null },
];
