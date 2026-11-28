/**
 * RADIOGRAFÍA DEL COBRO — cuatro casos entregados por el equipo.
 * Cifras, operaciones y textos copiados SIN CAMBIOS del material del diagrama.
 *
 * «TOTAL DE GANANCIA» es la etiqueta del material original. Corresponde al ingreso
 * adicional calculado = incremento aplicado al producto + tarifa de delivery.
 * No es un beneficio neto comprobado (no descuenta los gastos de cada entrega).
 *
 * `verificarRadiografia()` se ejecuta al compilar: si una operación no cuadra, la
 * compilación se detiene.
 *
 * Imágenes: no hay fotografías de los productos. Se usan ilustraciones gráficas
 * (no fotos). Para usar una foto real, escribe su ruta en `foto` (p. ej.
 * "/images/radiografia/cervezas.jpg") y reemplazará a la ilustración.
 */

export type Ilustracion = "cervezas" | "jabon" | "hamburguesas" | "mandil";

export type CasoCobro = {
  id: string;
  numero: number;
  /** título del caso tal como aparece en el material */
  titulo: string;
  /** nombre corto del producto para tarjetas */
  producto: string;
  /** frase de contexto del material */
  contexto: string;
  /** compras por unidades (cervezas, hamburguesas) */
  unidades?: { cantidad: number; nombre: string; precioOriginal: number; precioCobrado: number };
  /** etiquetas tal como las usa cada caso en el material */
  etiquetas: { original: string; cobrado: string; incremento: string };
  original: number;
  cobrado: number;
  incremento: number;
  delivery: number;
  total: number;
  explicacion: string;
  ilustracion: Ilustracion;
  foto: string | null;
};

export const casos: CasoCobro[] = [
  {
    id: "cervezas",
    numero: 1,
    titulo: "24 cervezas Paceña",
    producto: "24 cervezas Paceña",
    contexto: "El precio original de cada cerveza Paceña era de 13 Bs, pero se incrementó a 15 Bs por unidad.",
    unidades: { cantidad: 24, nombre: "cervezas", precioOriginal: 13, precioCobrado: 15 },
    etiquetas: { original: "Precio original total", cobrado: "Precio cobrado total", incremento: "Diferencia por incremento" },
    original: 312,
    cobrado: 360,
    incremento: 48,
    delivery: 15,
    total: 63,
    explicacion:
      "Por las 24 cervezas, el precio pasó de 312 Bs a 360 Bs, generando 48 Bs adicionales. Sumando los 15 Bs de delivery, se obtiene un ingreso adicional total de 63 Bs por pedido.",
    ilustracion: "cervezas",
    foto: null,
  },
  {
    id: "asepxia",
    numero: 2,
    titulo: "Jabón antiacné Asepxia",
    producto: "Jabón antiacné Asepxia",
    contexto: "El precio real del jabón Asepxia es de 49 Bs, pero se incrementó a 60 Bs para su comercialización.",
    etiquetas: { original: "Precio real", cobrado: "Precio cobrado", incremento: "Incremento" },
    original: 49,
    cobrado: 60,
    incremento: 11,
    delivery: 18,
    total: 29,
    explicacion:
      "El precio real del jabón Asepxia es de 49 Bs, pero se incrementó a 60 Bs para su comercialización, generando 11 Bs adicionales. Además, se cobra 18 Bs por el servicio de delivery. En total, se obtiene un ingreso adicional de 29 Bs por pedido.",
    ilustracion: "jabon",
    foto: null,
  },
  {
    id: "comida-callejera",
    numero: 3,
    titulo: "Comida callejera",
    producto: "8 hamburguesas",
    contexto: "La compra se realizó en la plaza Busch, aproximadamente a la 1:00 de la madrugada.",
    unidades: { cantidad: 8, nombre: "hamburguesas", precioOriginal: 12, precioCobrado: 14 },
    etiquetas: { original: "Costo original total", cobrado: "Precio cobrado total", incremento: "Diferencia" },
    original: 96,
    cobrado: 112,
    incremento: 16,
    delivery: 25,
    total: 41,
    explicacion:
      "Se compraron 8 hamburguesas a 12 Bs cada una, con un costo total de 96 Bs. Posteriormente, se vendieron a 14 Bs por unidad, obteniendo 16 Bs adicionales. Sumando los 25 Bs del servicio de delivery, se alcanza un ingreso adicional de 41 Bs por pedido.",
    ilustracion: "hamburguesas",
    foto: null,
  },
  {
    id: "mandil",
    numero: 4,
    titulo: "Compra del mercado (mandil)",
    producto: "Mandil",
    contexto: "Se realizó la compra de un mandil para lavar ropa en el mercado 25 de Mayo.",
    etiquetas: { original: "Precio original", cobrado: "Precio de venta", incremento: "Incremento" },
    original: 30,
    cobrado: 45,
    incremento: 15,
    delivery: 20,
    total: 35,
    explicacion:
      "Se realizó la compra de un mandil para lavar ropa en el mercado 25 de Mayo, a un precio original de 30 Bs. Posteriormente, se estableció un precio de venta de 45 Bs, generando 15 Bs adicionales. Sumando los 20 Bs por el servicio de delivery, se obtiene un ingreso adicional total de 35 Bs por pedido.",
    ilustracion: "mandil",
    foto: null,
  },
];

/** Comprueba cada operación del material. Si algo no cuadra, la compilación falla. */
export function verificarRadiografia(): void {
  const errores: string[] = [];
  for (const c of casos) {
    if (c.cobrado - c.original !== c.incremento) errores.push(`${c.titulo}: ${c.cobrado} − ${c.original} ≠ ${c.incremento}`);
    if (c.incremento + c.delivery !== c.total) errores.push(`${c.titulo}: ${c.incremento} + ${c.delivery} ≠ ${c.total}`);
    if (c.unidades) {
      const u = c.unidades;
      if (u.cantidad * u.precioOriginal !== c.original) errores.push(`${c.titulo}: ${u.cantidad} × ${u.precioOriginal} ≠ ${c.original}`);
      if (u.cantidad * u.precioCobrado !== c.cobrado) errores.push(`${c.titulo}: ${u.cantidad} × ${u.precioCobrado} ≠ ${c.cobrado}`);
    }
    // la explicación debe mencionar las cifras del caso
    for (const v of [c.incremento, c.delivery, c.total]) {
      if (!c.explicacion.includes(`${v} Bs`)) errores.push(`${c.titulo}: la explicación no menciona ${v} Bs`);
    }
  }
  if (errores.length) throw new Error("Radiografía del cobro inconsistente:\n- " + errores.join("\n- "));
}
