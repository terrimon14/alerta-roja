/**
 * Glosario contextual de «El peso de la mochila».
 *
 * Términos: EXACTAMENTE las palabras subrayadas en el informe
 *   (material_fuente/reportaje escrito deliverys.pdf) → 44 subrayados, 42 términos.
 * Definiciones: copiadas sin cambios de material_fuente/GLOSARIO - HIPERTEXTOS.pdf
 *   («Sus significados se explican según el contexto del reportaje»).
 *
 * - definicion: null → se muestra «Pendiente de revisión».
 * - fuente: enlace que el glosario da en lugar de una definición (UDAPE, INE, BCB).
 * - revision: discrepancia detectada entre el informe y el glosario, para el equipo.
 *
 * Para editar una definición, cambia solo el texto entre comillas.
 * No agregues términos que no estén subrayados en el informe.
 */

export type TerminoGlosario = {
  /** Debe coincidir con el id usado en las marcas [[texto|id]] de content/reportaje.ts */
  id: string;
  /** Cómo se muestra el término como título */
  termino: string;
  definicion: string | null;
  fuente: string | null;
  /**
   * Para siglas sin definición en el archivo del glosario: nombre completo tal como lo
   * escribe el propio reportaje (con su artículo). Se muestra como «Sigla de …».
   */
  sigla?: string;
  /** Nota interna para el equipo. No se muestra en la web. */
  revision?: string;
};

export const GLOSARIO_DESCRIPCION = "Sus significados se explican según el contexto del reportaje.";

export const glosario: TerminoGlosario[] = [
  {
    id: "rubro",
    termino: "Rubro",
    definicion: "Sector o actividad económica al que pertenece un trabajo o negocio. En el reportaje, se refiere al sector del servicio de delivery.",
    fuente: null,
  },
  {
    id: "sobreprecios",
    termino: "Sobreprecios",
    definicion: "Cobros por encima del precio real o habitual de un producto. En el texto, son los montos adicionales que algunos repartidores aplican a las compras.",
    fuente: null,
  },
  {
    id: "sobreprecio",
    termino: "Sobreprecio",
    definicion: "Cantidad que se cobra de más respecto al precio original del producto.",
    fuente: null,
  },
  {
    id: "incremento",
    termino: "Incremento",
    definicion: "Aumento de una cantidad o precio. En el reportaje, es la diferencia añadida al costo original de algunos productos.",
    fuente: null,
  },
  {
    id: "tarifa",
    termino: "Tarifa",
    definicion: "Precio establecido o cobrado por un servicio. Aquí se refiere principalmente al costo del traslado o entrega.",
    fuente: null,
  },
  {
    id: "repartidor",
    termino: "Repartidor",
    definicion: "Persona que transporta y entrega productos o pedidos a los clientes.",
    fuente: null,
  },
  {
    id: "jornada",
    termino: "Jornada",
    definicion: "Periodo de tiempo durante el cual una persona realiza su trabajo. En este caso, las horas que el repartidor pasa haciendo entregas.",
    fuente: null,
  },
  {
    id: "desgaste",
    termino: "Desgaste",
    definicion: "Deterioro que sufren las piezas o partes de un vehículo por el uso continuo.",
    fuente: null,
  },
  {
    id: "deteriorados",
    termino: "Deteriorados",
    definicion: "Que están dañados o en mal estado. En el reportaje, describe las calles y caminos que dificultan el recorrido.",
    fuente: null,
  },
  {
    id: "prolongados",
    termino: "Prolongados",
    definicion: "Que duran más tiempo de lo normal o esperado. Se refiere a recorridos que pueden extender la duración de una entrega.",
    fuente: null,
  },
  {
    id: "avería",
    termino: "Avería",
    definicion: "Falla o daño que impide que un vehículo o equipo funcione correctamente.",
    fuente: null,
  },
  {
    id: "prolongar",
    termino: "Prolongar",
    definicion: "Hacer que algo dure más tiempo. En el contexto, las condiciones del recorrido pueden prolongar el tiempo de entrega.",
    fuente: null,
  },
  {
    id: "colisionar",
    termino: "Colisionar",
    definicion: "Chocar violentamente contra otro vehículo u objeto. Se utiliza al describir un riesgo vial observado durante el seguimiento.",
    fuente: null,
  },
  {
    id: "handy",
    termino: "Handy",
    definicion: "Equipo portátil de comunicación utilizado por los repartidores para recibir o coordinar pedidos.",
    fuente: null,
  },
  {
    id: "radiofrecuencia",
    termino: "Radiofrecuencia",
    definicion: "Sistema de comunicación inalámbrica que permite transmitir y recibir señales. En el texto, se refiere al equipo de comunicación usado para coordinar entregas.",
    fuente: null,
  },
  {
    id: "desembolso",
    termino: "Desembolso",
    definicion: "Salida o gasto de dinero que una persona debe realizar. En el reportaje, son los pagos que el repartidor hace para trabajar.",
    fuente: null,
  },
  {
    id: "ingreso",
    termino: "Ingreso",
    definicion: "Dinero que una persona recibe por su trabajo o actividad. Se refiere a las ganancias obtenidas por las entregas.",
    fuente: null,
  },
  {
    id: "incrementan",
    termino: "Incrementan",
    definicion: "Aumentan una cantidad o precio. En el reportaje, algunos repartidores elevan el costo que comunican al cliente por ciertos productos.",
    fuente: null,
  },
  {
    id: "recargo",
    termino: "Recargo",
    definicion: "Cobro adicional que se suma a un precio o tarifa inicial. Puede aplicarse, por ejemplo, por tiempo de espera.",
    fuente: null,
  },
  {
    id: "delivery",
    termino: "Delivery",
    definicion: "Servicio de entrega de productos o pedidos a domicilio.",
    fuente: null,
  },
  {
    id: "encargos",
    termino: "Encargos",
    definicion: "Pedidos o solicitudes que una persona hace a otra para que compre, transporte o entregue algo.",
    fuente: null,
  },
  {
    id: "tarifas",
    termino: "Tarifas",
    definicion: "Precios establecidos para cobrar un servicio. En este caso, los montos que se cobran por las carreras o entregas.",
    fuente: null,
  },
  {
    id: "carreras",
    termino: "Carreras",
    definicion: "En este contexto, viajes o recorridos que realiza el repartidor para llevar un pedido a su destino.",
    fuente: null,
  },
  {
    id: "perspectiva",
    termino: "Perspectiva",
    definicion: "Punto de vista o manera de comprender una situación. En el texto, introduce otra experiencia o visión del trabajo de delivery.",
    fuente: null,
  },
  {
    id: "contraste",
    termino: "Contraste",
    definicion: "Comparación entre dos situaciones que presentan diferencias. Se usa para mostrar las diferencias entre repartidores organizados por empresas y trabajadores independientes.",
    fuente: null,
  },
  {
    id: "centrales",
    termino: "Centrales",
    definicion: "Organizaciones o puntos de coordinación que reciben, distribuyen y gestionan pedidos entre repartidores.",
    fuente: null,
  },
  {
    id: "autonomía",
    termino: "Autonomía",
    definicion: "Capacidad de organizar o decidir por cuenta propia. Se refiere a la libertad que tienen algunos repartidores para manejar sus horarios, pedidos y cobros.",
    fuente: null,
  },
  {
    id: "comprobantes",
    termino: "Comprobantes",
    definicion: "Documentos que sirven como prueba de una compra o pago, como una factura o recibo.",
    fuente: null,
  },
  {
    id: "recibo",
    termino: "Recibo",
    definicion: "Documento que registra o confirma el pago realizado por un producto o servicio.",
    fuente: null,
  },
  {
    id: "consumidores",
    termino: "Consumidores",
    definicion: "Personas que compran o utilizan productos y servicios. En el reportaje, quienes solicitan y pagan los pedidos.",
    fuente: null,
  },
  {
    id: "económico",
    termino: "Económico",
    definicion: "Que tiene relación con el dinero, los gastos, los ingresos o los costos. En el texto, describe la conveniencia de un servicio en comparación con otro.",
    fuente: null,
  },
  {
    id: "registro sanitario",
    termino: "Registro sanitario",
    definicion: "Autorización o identificación oficial que acredita que un producto cumple requisitos sanitarios para su comercialización. En el reportaje, se menciona porque una bebida recibida no contaba con él.",
    fuente: null,
  },
  {
    id: "procedencia",
    termino: "Procedencia",
    definicion: "Lugar, origen o fuente de donde viene un producto. Se refiere a la preocupación por saber de dónde provenía la bebida recibida.",
    fuente: null,
  },
  {
    id: "condiciones",
    termino: "Condiciones",
    definicion: "Características o estado en el que se encuentra algo. En el texto, se refiere a la calidad, seguridad o estado esperado de los productos y del servicio.",
    fuente: null,
  },
  {
    id: "artículo",
    termino: "Artículo",
    definicion: "Producto u objeto que se compra, vende o transporta. En el reportaje, se refiere a los bienes que los clientes solicitan mediante delivery.",
    fuente: null,
  },
  {
    id: "acuerdos",
    termino: "Acuerdos",
    definicion: "Compromisos o condiciones aceptadas entre dos o más personas. En el texto, son los compromisos sobre pagos, pedidos y entregas.",
    fuente: null,
  },
  {
    id: "inconvenientes",
    termino: "Inconvenientes",
    definicion: "Problemas, dificultades o situaciones que complican el desarrollo normal del servicio.",
    fuente: null,
  },
  {
    id: "udape",
    termino: "UDAPE",
    definicion: null,
    sigla: "la Unidad de Análisis de Políticas Sociales y Económicas",
    fuente: "https://www.udape.gob.bo/wp-content/uploads/2026/03/Analisis-de-la-condicion-actividad-2025.pdf",
    revision: "El archivo del glosario solo trae el enlace a la fuente, sin definición. Además, el enlace corresponde a un documento de 2025, mientras que el informe cita el estudio «Análisis de la población ocupada, desocupada e inactiva en Bolivia entre los años 2015 y 2024». Confirmar que es la fuente correcta.",
  },
  {
    id: "informalidad",
    termino: "Informalidad",
    definicion: "Situación laboral en la que el trabajo o la actividad económica no está plenamente registrado o protegido por las normas y sistemas formales. En el reportaje, ayuda a contextualizar el trabajo de delivery en Bolivia.",
    fuente: null,
  },
  {
    id: "ine",
    termino: "INE",
    definicion: null,
    sigla: "el Instituto Nacional de Estadística",
    fuente: "https://www.ine.gob.bo/index.php/publicaciones/boletin-estadistico-parque-automotor-2024/",
    revision: "El archivo del glosario solo trae el enlace a la fuente, sin definición.",
  },
  {
    id: "dimensionar",
    termino: "Dimensionar",
    definicion: "Comprender o calcular la magnitud, importancia o alcance de una situación. En el texto, permite entender cuántas motocicletas existen en el país y la relevancia de este medio de transporte.",
    fuente: null,
  },
  {
    id: "bcb",
    termino: "BCB",
    definicion: null,
    sigla: "el Banco Central de Bolivia",
    fuente: "https://www.bcb.gob.bo/informe-de-estabilidad-financiera",
    revision: "El archivo del glosario solo trae el enlace a la fuente, sin definición.",
  },
];

const porId = new Map(glosario.map((t) => [t.id, t]));

export function getTermino(id: string): TerminoGlosario | undefined {
  return porId.get(id);
}

/** Orden alfabético en español (ignora tildes y mayúsculas). */
export function glosarioOrdenado(): TerminoGlosario[] {
  return [...glosario].sort((a, b) =>
    a.termino.localeCompare(b.termino, "es", { sensitivity: "base" }),
  );
}

/** Ancla estable para la página /glosario (#termino-...) */
export function anclaTermino(id: string): string {
  return (
    "termino-" +
    id
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/\s+/g, "-")
  );
}
