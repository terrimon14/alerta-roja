import { seccionesLectura, rutaSeccion } from "./estructura";

export type ItemNav = {
  href: string;
  etiqueta: string;
  /** id de la sección equivalente en la portada */
  ancla: string;
  hijos?: { href: string; etiqueta: string; numero: number }[];
};

export const navegacion: ItemNav[] = [
  { href: "/informacion", etiqueta: "Información", ancla: "informacion" },
  {
    href: "/reportaje",
    etiqueta: "Reportaje escrito",
    ancla: "reportaje",
    // Las siete secciones del reportaje continuo (anclas dentro de /reportaje)
    hijos: seccionesLectura.map((s) => ({
      href: rutaSeccion(s.id),
      etiqueta: s.tituloCorto,
      numero: s.numero,
    })),
  },
  { href: "/audiovisual", etiqueta: "Reportaje audiovisual", ancla: "audiovisual" },
  { href: "/entrevista", etiqueta: "Entrevista", ancla: "entrevista" },
  { href: "/podcast", etiqueta: "Podcast", ancla: "podcast" },
  { href: "/equipo", etiqueta: "Equipo de investigación", ancla: "equipo" },
];
