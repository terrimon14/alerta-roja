import { seccionesLectura, rutaSeccion } from "./estructura";
import { apartados, complementarias } from "./apartados";

export type ItemNav = {
  href: string;
  etiqueta: string;
  /** número de apartado (01–05) y su categoría */
  numero: number;
  categoria: string;
  /** id de la sección equivalente en la portada */
  ancla?: string;
  hijos?: { href: string; etiqueta: string; numero: number }[];
};

/** Menú principal: los cinco apartados, en el orden definitivo. */
export const navegacion: ItemNav[] = apartados.map((a) => ({
  href: a.href,
  etiqueta: a.titulo,
  numero: a.numero,
  categoria: a.categoria,
  ancla: a.ancla,
  // El apartado 1 (reportaje escrito) despliega sus siete secciones (anclas dentro de /reportaje)
  hijos:
    a.href === "/reportaje"
      ? seccionesLectura.map((s) => ({ href: rutaSeccion(s.id), etiqueta: s.tituloCorto, numero: s.numero }))
      : undefined,
}));

/** Secciones complementarias, accesibles desde «Más», el menú móvil y el pie de página. */
export const navegacionComplementaria = complementarias;
