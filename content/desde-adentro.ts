import type { Fragmento } from "./entrevista";

/**
 * DESDE ADENTRO — el apartado del infiltrado.
 *
 * Contenido: el episodio en video «El infiltrado» (`infiltrado`) y los párrafos del
 * reportaje escrito que registran los seguimientos desde el interior del servicio.
 * La entrevista con José Serpa NO va aquí: pertenece a «Detrás del casco» (/entrevista,
 * resumen en content/resumen-entrevista.ts).
 */

/**
 * MATERIAL ADICIONAL DEL INFILTRADO (opcional).
 * Mientras `testimonio` sea null e `imagenes` esté vacío, no se muestra nada.
 * - testimonio: cada párrafo, tal como lo entregue el equipo (sin reescribir).
 * - imagenes: copia las fotos en public/images/desde-adentro/ y añádelas aquí.
 */
export type ImagenApoyo = { src: string; alt: string; width: number; height: number; pie?: string };

export const desdeAdentro = {
  testimonio: null as string[] | null,
  imagenes: [] as ImagenApoyo[],
};

/**
 * Lo que el reportaje escrito registró desde el interior del servicio: seguimientos y
 * acompañamientos durante las jornadas. Párrafos LITERALES; no son el testimonio del infiltrado.
 */
export const registrosSeguimiento: { etiqueta: string; fragmento: Fragmento }[] = [
  { etiqueta: "El encargo del mandil", fragmento: { seccion: "el-precio-que-cambia", parrafo: 1 } },
  { etiqueta: "La hamburguesa", fragmento: { seccion: "el-precio-que-cambia", parrafo: 2 } },
  { etiqueta: "La botella de vino", fragmento: { seccion: "el-precio-que-cambia", parrafo: 3 } },
  { etiqueta: "Un pedido sin incremento", fragmento: { seccion: "el-precio-que-cambia", parrafo: 4 } },
  { etiqueta: "Las rutas que se eligen", fragmento: { seccion: "trabajar-sobre-dos-ruedas", parrafo: 3 } },
  { etiqueta: "Los riesgos del camino", fragmento: { seccion: "trabajar-sobre-dos-ruedas", parrafo: 4 } },
  { etiqueta: "El alquiler del «handy»", fragmento: { seccion: "trabajar-sobre-dos-ruedas", parrafo: 5 } },
  { etiqueta: "El recibo de la farmacia", fragmento: { seccion: "el-comprobante-que-falta", parrafo: 2 } },
];

/**
 * EL INFILTRADO — episodio en video (material entregado por el equipo).
 * - `presentacion`: texto LITERAL del equipo; no se resume ni se reescribe.
 * - `momentos`: lo que muestra el video según el resumen del equipo. No se agregan
 *   diálogos, testimonios ni escenas que no estén en ese resumen.
 * - No se nombra al infiltrado ni al cliente.
 * - Los 25 Bs entre la compra y el total NO son ganancia neta: son 15 Bs de diferencia
 *   en el producto más 10 Bs por delivery; no se conocen los otros gastos del repartidor.
 */
export const infiltrado = {
  youtubeUrl: "https://www.youtube.com/watch?v=SarxMPUWRXs",
  titulo: "El infiltrado",
  presentacion:
    "En este nuevo episodio del infiltrado nos adentramos en el día a día del servicio de delivery para descubrir todos los secretos detrás de cada entrega. Acompañaremos al repartidor en su ruta para ver de cerca cómo funciona su trabajo, de qué manera se gestionan los cobros adicionales y, lo más importante, cuál es la reacción real de los clientes al momento de recibir su pedido: ¿pagarán sin decir nada o habrá algún reclamo?",
  momentos: [
    { titulo: "Preparación", texto: "El equipo se dirige a una central de delivery para equiparse y esperar un pedido." },
    { titulo: "Compra del producto", texto: "Se realiza el pedido de una botella de vino. El repartidor infiltrado compra el producto en una tienda por 35 Bs." },
    { titulo: "Entrega y cobro", texto: "Al llegar al domicilio del cliente, cobra 50 Bs por el producto y 10 Bs por el servicio de entrega: un total de 60 Bs." },
    { titulo: "Reacción del cliente", texto: "El cliente acepta el pedido sin realizar objeciones ni reclamos sobre el costo." },
  ],
  /** Desglose económico del caso (Bs). */
  cifras: { compra: 35, producto: 50, diferencia: 15, delivery: 10, total: 60 },
};

/** Se ejecuta al compilar la página: si una operación del caso no cuadra, la compilación se detiene. */
export function verificarInfiltrado(): void {
  const c = infiltrado.cifras;
  if (c.compra + c.diferencia !== c.producto || c.producto + c.delivery !== c.total) {
    throw new Error("content/desde-adentro.ts → infiltrado.cifras: las operaciones no cuadran.");
  }
}
