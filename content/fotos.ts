/**
 * Registro central de fotografías del reportaje.
 * Archivos en public/fotos_delivery/ (se respeta la carpeta original).
 *
 * `pie` y `credito`: pie de foto y autor. Son los mismos en todas las apariciones de la foto
 *   (FotoEditorial los toma de aquí). `null` → no se muestra; no se inventan pies ni créditos.
 * `foco` → object-position para recortes editoriales (qué parte de la foto se conserva).
 *
 * Fotos NO usadas a propósito (pendientes de confirmación del equipo):
 * - delivery_recogiendo_pedido.png → mismo formato que la anterior; confirmar que es una foto real.
 * - delivery_en_moto_de_posando_de_lateral.jpg → es la misma toma que delivery_de_lado_en_moto.jpg.
 * - estacion_de_deliverys_esperando_pedidos.webp (`esperando`) → retirada; en su lugar se usa `grupo`.
 */

export type Foto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  pie: string | null;
  credito: string | null;
  foco: string;
};

export const fotos = {
  mochila: {
    src: "/fotos_delivery/otra_toma_delivery_en_moto.JPG",
    width: 5285,
    height: 4284,
    alt: "Repartidor de espaldas sobre su motocicleta, con capucha gris y una gran mochila térmica azul en primer plano.",
    pie: null,
    credito: null,
    foco: "50% 55%",
  },
  grupo: {
    src: "/fotos_delivery/estacion_de_delivery_otra_vista.jpg",
    width: 2160,
    height: 1366,
    alt: "Grupo de repartidores con casco junto a sus motocicletas estacionadas y sus mochilas térmicas, en una calle con árboles.",
    pie: "Motocicletas equipadas con mochilas de reparto, listas para realizar pedidos.",
    credito: "Virginia Soliz",
    foco: "55% 50%",
  },
  nocturna: {
    src: "/fotos_delivery/delivery_mostrando_cara_de_lado.JPG",
    width: 5712,
    height: 4284,
    alt: "De noche, un repartidor con capucha de pie junto a su motocicleta con el faro encendido, en una calle residencial.",
    pie: "Repartidor de Delivery: esperando al cliente para entregar su pedido.",
    credito: "Denis Vásquez",
    foco: "45% 50%",
  },
  celular: {
    src: "/fotos_delivery/delivery_de_frente_con_capucha_viendo_abajo.jpg",
    width: 609,
    height: 1082,
    alt: "De noche, un repartidor con capucha y el rostro cubierto mira la pantalla de su celular.",
    pie: "Repartidor de delivery, durante su jornada laboral, mientras espera la llegada de un nuevo pedido.",
    credito: "Denis Vásquez",
    foco: "50% 40%",
  },
  enMoto: {
    src: "/fotos_delivery/delivery_de_lado_en_moto.jpg",
    width: 1920,
    height: 1080,
    alt: "Repartidor con capucha y el rostro cubierto sentado en su motocicleta frente a una reja, con su mochila térmica a la espalda.",
    pie: null,
    credito: null,
    foco: "55% 45%",
  },
  esperando: {
    src: "/fotos_delivery/estacion_de_deliverys_esperando_pedidos.webp",
    width: 992,
    height: 558,
    alt: "Repartidores con casco y chalecos rojos esperando junto a sus motocicletas en la calle.",
    pie: null,
    credito: null,
    foco: "40% 50%",
  },
  retrato: {
    src: "/fotos_delivery/delivery_de_espalda_en_moto.JPG",
    width: 5712,
    height: 4284,
    alt: "Primer plano de un repartidor con capucha y el rostro cubierto, con una radio sujeta al pecho y su mochila térmica azul.",
    pie: null,
    credito: null,
    foco: "40% 35%",
  },
  casilla: {
    // 1408×3104 con franjas negras arriba y abajo (y la marca «Dola AI» en la inferior):
    // `foco` y el recorte 4:5 de «Detrás del casco» dejan fuera ambas franjas.
    src: "/fotos_delivery/delivery_viendo_una_casilla_de_costado.png",
    width: 1408,
    height: 3104,
    alt: "José Serpa durante la entrega de un pedido: de noche, con casco y mochila térmica azul, frente a la ventanilla de una casilla.",
    pie: "Repartidor de Delivery, José Serpa: entregando un pedido en la recepción de un edificio.",
    credito: "Virginia Soliz",
    foco: "50% 42%",
  },
  motocicleta: {
    src: "/fotos_delivery/foto_motocicleta.png",
    width: 697,
    height: 525,
    alt: "Motocicleta de delivery estacionada de noche, con una mochila térmica azul sujeta al asiento.",
    pie: "Motocicleta de Delivery, medio de transporte utilizado por el repartidor para trasladar los pedidos durante su jornada laboral.",
    credito: "Pablo Rueda",
    foco: "50% 50%",
  },
  comprobante: {
    src: "/fotos_delivery/foto_comprobante.png",
    width: 435,
    height: 597,
    alt: "Mano que sostiene el comprobante impreso de una compra de supermercado, con el detalle de productos y un total de Bs 92.",
    pie: "Comprobante: precios de las compras de productos en el supermercado.",
    credito: "Virginia Soliz",
    foco: "50% 50%",
  },
  filaMotos: {
    src: "/fotos_delivery/estacion_de_delivery3.webp",
    width: 992,
    height: 558,
    alt: "Fila de motocicletas estacionadas en una calle; al fondo, un repartidor con mochila térmica roja.",
    pie: "Estacionamiento de Deliverys: esperando pedidos para realizar la compra y entrega.",
    credito: "Denis Vásquez",
    foco: "50% 50%",
  },
} satisfies Record<string, Foto>;

export type FotoId = keyof typeof fotos;

export const logo = {
  src: "/logo/logo.png",
  width: 1274,
  height: 1234,
  alt: "Logo de Alerta Roja",
};
