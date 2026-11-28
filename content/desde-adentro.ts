import type { Fragmento } from "./entrevista";
import type { FotoId } from "./fotos";

/**
 * DESDE ADENTRO — cómo es trabajar en el servicio de delivery.
 *
 * Fuente del contenido principal: la entrevista en video con José Serpa (la misma que se
 * publica en «Detrás del casco»), a partir del resumen entregado por el equipo.
 * - Se escribe en tercera persona, sin comillas: es un resumen, no una transcripción.
 * - José Serpa es repartidor entrevistado. NO se le presenta como «el infiltrado».
 * - El video no se repite aquí: se enlaza a «Detrás del casco».
 *
 * Fotografías: imágenes de apoyo sobre el trabajo de delivery (content/fotos.ts).
 * Ninguna corresponde a José Serpa ni se presenta como retrato suyo.
 * `faltan`: fotografías que el apartado necesita y aún no existen en el proyecto.
 */

export const fuente = {
  entrevistado: "José Serpa",
  oficio: "Repartidor",
  edad: "40 años",
  experiencia: "Aproximadamente seis años en el rubro",
  lugar: "Una plazuela de Cochabamba",
  formato: "Entrevista en video",
};

export const presentacion =
  "El video presenta una entrevista realizada en una plazuela de Cochabamba con José Serpa, un repartidor de 40 años con aproximadamente seis años de experiencia en el rubro del delivery. Comparte los aspectos positivos y negativos de su oficio y los aprendizajes que ha adquirido trabajando.";

export type Tema = { titulo: string; parrafos: string[] };

export type BloqueOficio = {
  id: string;
  numero: number;
  titulo: string;
  temas: Tema[];
  /** fotografía de apoyo grande del bloque */
  foto: FotoId;
  /** fotografía secundaria, entre los temas */
  fotoSecundaria?: FotoId;
  /** fotografías que harían falta para este bloque (se muestran como espacios preparados) */
  faltan: { titulo: string; detalle: string }[];
};

export const bloques: BloqueOficio[] = [
  {
    id: "inicios",
    numero: 1,
    titulo: "Inicios, crecimiento y dinámicas del trabajo",
    temas: [
      {
        titulo: "Primeros pasos",
        parrafos: [
          "Comenzó repartiendo botellones de agua por un sueldo mínimo. Posteriormente compró una bicicleta para trabajar por las tardes, mientras combinaba ambos empleos.",
        ],
      },
      {
        titulo: "Evolución del servicio",
        parrafos: [
          "Señala que la demanda de delivery creció notablemente. Antes se concentraba principalmente en los horarios de comida; actualmente las personas utilizan este servicio para diferentes tipos de envíos y recados cotidianos.",
        ],
      },
      {
        titulo: "Sacrificios familiares",
        parrafos: [
          "Explica que le gusta trabajar en la calle y en moto, pero que el oficio exige sacrificar horarios habituales para compartir con la familia, como el almuerzo o la cena, porque esos momentos coinciden con los horarios de mayor demanda e ingresos.",
        ],
      },
    ],
    foto: "esperando",
    fotoSecundaria: "celular",
    faltan: [],
  },
  {
    id: "vehiculos-y-clientes",
    numero: 2,
    titulo: "Bicicleta frente a motocicleta y dificultades con los clientes",
    temas: [
      {
        titulo: "Diferencias entre vehículos",
        parrafos: [
          "La bicicleta permite utilizar atajos y ciclovías, pero limita las distancias y dificulta los trayectos con subidas. La motocicleta permite realizar recorridos más largos y obtener mayores ingresos, aunque también implica gastos como la gasolina.",
        ],
      },
      {
        titulo: "Cobros y clientes difíciles",
        parrafos: [
          "Relata situaciones con clientes que regatean, no pagan o dejan pedidos sin recibir. Menciona experiencias relacionadas con pedidos de trancapecho y conflictos en distintas zonas.",
        ],
      },
      {
        titulo: "Sobreprecios y mala reputación",
        parrafos: [
          "Critica a los repartidores que incrementan los precios de los productos o inventan tiempos de espera para obtener unos bolivianos adicionales. Advierte que estas prácticas perjudican la reputación del sector y dificultan su profesionalización.",
        ],
      },
    ],
    foto: "filaMotos",
    fotoSecundaria: "grupo",
    faltan: [
      { titulo: "Repartidor en bicicleta", detalle: "Para acompañar la comparación entre bicicleta y motocicleta." },
      { titulo: "Entrega de un pedido", detalle: "El momento en que el repartidor entrega el pedido y cobra al cliente." },
    ],
  },
];

/** Comparación visual bicicleta / motocicleta (datos del tema «Diferencias entre vehículos»). */
export const comparacionVehiculos = {
  bicicleta: { a_favor: ["Permite utilizar atajos", "Permite usar ciclovías"], en_contra: ["Limita las distancias", "Dificulta los trayectos con subidas"] },
  motocicleta: { a_favor: ["Recorridos más largos", "Mayores ingresos"], en_contra: ["Gastos como la gasolina"] },
};

export const mensajeFinal = {
  titulo: "Mensaje final",
  parrafos: [
    "Al finalizar, pide empatía y buen trato por parte de los clientes.",
    "También llama a sus compañeros repartidores a ser solidarios y respetuosos para realizar bien su trabajo y proteger el sustento de todos.",
  ],
};

/**
 * TESTIMONIO DEL INFILTRADO — pendiente.
 * El equipo aún no entregó este material. Mientras `testimonio` sea null y `imagenes`
 * esté vacío, la página lo indica como pendiente.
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
