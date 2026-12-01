import { introduccion, secciones, conclusion } from "./reportaje";
import type { FotoId } from "./fotos";

/**
 * Estructura del reportaje escrito, fiel al documento original:
 * título → introducción (3 párrafos) → siete secciones temáticas → conclusión.
 * Es UNA lectura continua en /reportaje; cada parte tiene su ancla (#id).
 *
 * Aquí solo se decide la PRESENTACIÓN (fotos, frases destacadas, gráficos),
 * nunca el texto: el texto vive en content/reportaje.ts tal como está en el PDF.
 *
 * Fotografías: se reparten por su relación con el tema de cada sección, sin
 * atribuirlas a testimonios concretos. Los pies de foto y créditos siguen el
 * documento «PIES DE FOTO» del equipo; una foto sin `pie` se muestra sin descripción.
 *
 * Pendiente de revisión editorial: en «El comprobante que falta» el caso de la farmacia
 * aparece descrito en dos párrafos. Se conserva tal como está en el PDF.
 *
 * Los destacados son frases LITERALES del informe. `verificarContenido()` lo comprueba
 * durante la compilación (si una frase no existe en el texto, `next build` falla).
 */

export const INTRO_ID = "introduccion";
export const CONCLUSION_ID = "conclusion";

/** Pie de foto literal y autor de la fotografía. */
export type PieFoto = { texto: string; credito: string };

/** Elementos que se intercalan después del párrafo `despuesDe` (base 0). */
export type Inserto =
  | { tipo: "destacado"; despuesDe: number; texto: string }
  | { tipo: "foto"; despuesDe: number; foto: FotoId; pie?: PieFoto }
  | { tipo: "desglose-mandil"; despuesDe: number }
  | { tipo: "cifras-contexto"; despuesDe: number };

export type Presentacion = {
  /** foto grande de apertura, bajo el título de la sección */
  foto?: FotoId;
  /** pie y crédito de la foto de apertura */
  pie?: PieFoto;
  /** recorte de la foto de apertura; si falta, 16 / 9 (horizontales) o 4 / 5 (verticales) */
  aspectoFoto?: string;
  insertos: Inserto[];
};

/** Foto de la cabecera del reportaje. */
export const FOTO_PORTADA: FotoId = "mochila";

const presentacion: Record<string, Presentacion> = {
  "el-precio-que-cambia": {
    foto: "celular",
    pie: {
      texto: "Repartidor de delivery, durante su jornada laboral, mientras espera la llegada de un nuevo pedido.",
      credito: "Denis Vásquez",
    },
    insertos: [
      {
        tipo: "destacado",
        despuesDe: 0,
        texto:
          "El cliente recibe un precio, lo acepta y realiza el pago sin conocer necesariamente cuánto costó el artículo en el establecimiento comercial.",
      },
      { tipo: "desglose-mandil", despuesDe: 1 },
    ],
  },
  "trabajar-sobre-dos-ruedas": {
    foto: "motocicleta",
    // Se muestra en su formato original (≈ 4:3) para no cortar las ruedas.
    aspectoFoto: "697 / 525",
    pie: {
      texto:
        "Motocicleta de Delivery, medio de transporte utilizado por el repartidor para trasladar los pedidos durante su jornada laboral.",
      credito: "Pablo Rueda",
    },
    insertos: [
      {
        tipo: "destacado",
        despuesDe: 0,
        texto: "Para un repartidor, la motocicleta es su principal herramienta de trabajo.",
      },
    ],
  },
  "mas-alla-de-la-tarifa": {
    foto: "nocturna",
    pie: {
      texto: "Repartidor de Delivery: esperando al cliente para entregar su pedido.",
      credito: "Denis Vásquez",
    },
    insertos: [
      {
        tipo: "destacado",
        despuesDe: 5,
        texto: "Esta diferencia de información facilita que algunos incrementos pasen inadvertidos.",
      },
    ],
  },
  "entre-centrales": {
    insertos: [
      {
        tipo: "foto",
        despuesDe: 1,
        foto: "grupo",
        pie: {
          texto: "Motocicletas equipadas con mochilas de reparto, listas para realizar pedidos.",
          credito: "Virginia Soliz",
        },
      },
    ],
  },
  "el-comprobante-que-falta": {
    foto: "comprobante",
    // Se muestra en su formato original (vertical) para no cortar el comprobante.
    aspectoFoto: "435 / 597",
    pie: {
      texto: "Comprobante: precios de las compras de productos en el supermercado.",
      credito: "Virginia Soliz",
    },
    insertos: [],
  },
  "lo-que-viven-los-consumidores": {
    // No hay fotografías de consumidores: la sección va sin foto para no sugerir escenas que no existen.
    insertos: [
      {
        tipo: "destacado",
        despuesDe: 2,
        texto:
          "La experiencia refleja que recibir un pedido también implica confiar en que el artículo entregado cumple con las condiciones esperadas.",
      },
    ],
  },
  "contexto-laboral": {
    foto: "filaMotos",
    pie: {
      texto: "Estacionamiento de Deliverys: esperando pedidos para realizar la compra y entrega.",
      credito: "Denis Vásquez",
    },
    insertos: [{ tipo: "cifras-contexto", despuesDe: 2 }],
  },
};

export type SeccionLectura = {
  id: string;
  numero: number;
  titulo: string;
  /** parte del título anterior a los dos puntos (para índices compactos; texto literal) */
  tituloCorto: string;
  parrafos: string[];
} & Presentacion;

export const seccionesLectura: SeccionLectura[] = secciones.map((s, i) => ({
  id: s.id,
  numero: i + 1,
  titulo: s.titulo,
  tituloCorto: s.titulo.split(":")[0],
  parrafos: s.parrafos,
  ...(presentacion[s.id] ?? { insertos: [] }),
}));

/** Entradas del índice de contenidos, en el orden del documento. */
export type EntradaIndice = { id: string; numero: number | null; etiqueta: string; corta: string };

export const indiceReportaje: EntradaIndice[] = [
  { id: INTRO_ID, numero: null, etiqueta: "Introducción", corta: "Introducción" },
  ...seccionesLectura.map((s) => ({ id: s.id, numero: s.numero, etiqueta: s.titulo, corta: s.tituloCorto })),
  { id: CONCLUSION_ID, numero: null, etiqueta: "Conclusión", corta: "Conclusión" },
];

/** Todas las partes con su texto, para búsquedas (glosario, entrevistas). */
export function partesReportaje() {
  return [
    { id: INTRO_ID, etiqueta: "Introducción", numero: null as number | null, parrafos: introduccion },
    ...seccionesLectura.map((s) => ({ id: s.id, etiqueta: s.tituloCorto, numero: s.numero as number | null, parrafos: s.parrafos })),
    { id: CONCLUSION_ID, etiqueta: "Conclusión", numero: null as number | null, parrafos: conclusion },
  ];
}

export function rutaSeccion(id: string) {
  return `/reportaje#${id}`;
}

export function getSeccionLectura(id: string) {
  return seccionesLectura.find((s) => s.id === id);
}

/** Quita las marcas del glosario: "[[tarifa|tarifa]]" → "tarifa" */
export function textoPlano(texto: string): string {
  return texto.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1");
}

/**
 * Comprobaciones de integridad del contenido. Se ejecuta al compilar /reportaje:
 * si algo no coincide con el informe, la compilación se detiene.
 */
export function verificarContenido(idsGlosario: Set<string>): void {
  const errores: string[] = [];
  if (introduccion.length !== 3) errores.push(`La introducción debe tener 3 párrafos y tiene ${introduccion.length}.`);
  if (secciones.length !== 7) errores.push(`Se esperaban 7 secciones temáticas y hay ${secciones.length}.`);
  const todos = partesReportaje().flatMap((p) => p.parrafos);
  const marcas = todos.flatMap((p) => [...p.matchAll(/\[\[[^|\]]+\|([^\]]+)\]\]/g)].map((m) => m[1]));
  if (marcas.length !== 44) errores.push(`Se esperaban 44 palabras marcadas y hay ${marcas.length}.`);
  for (const id of new Set(marcas)) {
    if (!idsGlosario.has(id)) errores.push(`El término «${id}» está marcado pero no existe en el glosario.`);
  }
  for (const id of idsGlosario) {
    if (!marcas.includes(id)) errores.push(`El término «${id}» está en el glosario pero no aparece marcado.`);
  }
  for (const id of Object.keys(presentacion)) {
    if (!secciones.some((s) => s.id === id)) errores.push(`Presentación para una sección inexistente: ${id}`);
  }
  for (const s of seccionesLectura) {
    for (const ins of s.insertos) {
      if (ins.despuesDe >= s.parrafos.length) errores.push(`Inserto fuera de rango en «${s.tituloCorto}».`);
      if (ins.tipo === "destacado" && !s.parrafos.some((p) => textoPlano(p).includes(ins.texto))) {
        errores.push(`Destacado no literal en «${s.tituloCorto}»: ${ins.texto}`);
      }
    }
  }
  if (errores.length) throw new Error("Contenido inconsistente:\n- " + errores.join("\n- "));
}
