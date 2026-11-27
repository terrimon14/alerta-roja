import { secciones } from "./reportaje";
import { getSeccionLectura, textoPlano } from "./estructura";

/**
 * Voces de la investigación, según el informe (material_fuente/reportaje escrito deliverys.pdf).
 *
 * En material_fuente NO hay transcripciones de entrevistas: solo el reportaje y el glosario.
 * Por eso cada testimonio se presenta con los párrafos LITERALES del reportaje en los que
 * aparece, sin comillas de cita directa: el reportaje narra lo que dijeron, no lo transcribe.
 *
 * Personas identificadas por nombre en el informe: José Serpa, Iván y Pablo. No hay otras.
 * Las demás experiencias (repartidores y consumidores sin nombre) van en `otrasVoces`
 * y nunca se atribuyen a las personas identificadas.
 *
 * `verificarTestimonios()` se ejecuta al compilar /entrevista: comprueba que cada fragmento
 * exista, que el nombre aparezca en sus párrafos y que cada cifra esté escrita en el texto.
 */

export type Fragmento = { seccion: string; parrafo: number };

export type Cifra = {
  /** cifra tal como se destaca en pantalla */
  valor: string;
  /** qué representa (resumen fiel del párrafo, no una cita) */
  detalle: string;
  fuente: Fragmento;
  /** fragmentos de texto que deben aparecer literalmente en el párrafo fuente */
  comprobar: string[];
};

export type BloqueTematico = { titulo: string; fragmento: Fragmento };

export type Entrevistado = {
  nombre: string;
  /** tipo de participación, solo si el reportaje lo respalda */
  tipo: string | null;
  /** lugar de la entrevista, si el reportaje lo menciona */
  lugar: string | null;
  presentacion: string;
  /** ruta de una foto real del entrevistado; null = espacio reservado «Fotografía pendiente» */
  foto: string | null;
  fragmentos: Fragmento[];
  cifras: Cifra[];
  bloques: BloqueTematico[];
};

export const entrevistados: Entrevistado[] = [
  {
    nombre: "José Serpa",
    tipo: "Repartidor",
    lugar: null,
    presentacion: "Repartidor con aproximadamente seis años en el rubro. Recibe pedidos mediante una central.",
    foto: null,
    fragmentos: [
      { seccion: "trabajar-sobre-dos-ruedas", parrafo: 1 },
      { seccion: "entre-centrales", parrafo: 1 },
      { seccion: "lo-que-viven-los-consumidores", parrafo: 5 },
    ],
    cifras: [],
    bloques: [],
  },
  {
    nombre: "Iván",
    tipo: "Repartidor independiente",
    lugar: "Parque Demetrio Canelas",
    presentacion:
      "Trabaja de manera independiente y fue entrevistado en el parque Demetrio Canelas. Su testimonio aborda el aumento de precios en las bebidas, los recargos por tiempo de espera y lo que puede ganar en una jornada.",
    foto: null,
    fragmentos: [
      { seccion: "mas-alla-de-la-tarifa", parrafo: 1 },
      { seccion: "mas-alla-de-la-tarifa", parrafo: 3 },
      { seccion: "entre-centrales", parrafo: 3 },
    ],
    cifras: [
      {
        valor: "Bs 10–11 → 13–14",
        detalle: "Una cerveza que cuesta entre Bs 10 y Bs 11 puede ofrecerse al consumidor entre Bs 13 y Bs 14, según su ejemplo.",
        fuente: { seccion: "mas-alla-de-la-tarifa", parrafo: 1 },
        comprobar: ["entre Bs 10 y Bs 11", "entre Bs 13 y Bs 14"],
      },
      {
        valor: "+ Bs 2 a 5",
        detalle: "Lo que algunos repartidores agregan a la entrega cuando deben esperar en un establecimiento.",
        fuente: { seccion: "mas-alla-de-la-tarifa", parrafo: 3 },
        comprobar: ["entre Bs 2 y Bs 5"],
      },
      {
        valor: "Bs 150",
        detalle: "Lo que busca ganar al día.",
        fuente: { seccion: "entre-centrales", parrafo: 3 },
        comprobar: ["Bs 150 al día"],
      },
      {
        valor: "Bs 250",
        detalle: "Lo que puede alcanzar en jornadas favorables.",
        fuente: { seccion: "entre-centrales", parrafo: 3 },
        comprobar: ["jornadas favorables, puede alcanzar los Bs 250"],
      },
      {
        valor: "10 a 12",
        detalle: "Entregas que puede realizar por turno.",
        fuente: { seccion: "entre-centrales", parrafo: 3 },
        comprobar: ["entre diez y doce entregas por turno"],
      },
      {
        valor: "≈ Bs 4.250",
        detalle: "Ingreso mensual aproximado, según su propio cálculo.",
        fuente: { seccion: "entre-centrales", parrafo: 3 },
        comprobar: ["calculó que sus ingresos mensuales pueden aproximarse a Bs 4.250"],
      },
    ],
    bloques: [
      { titulo: "El precio de las bebidas", fragmento: { seccion: "mas-alla-de-la-tarifa", parrafo: 1 } },
      { titulo: "El tiempo de espera", fragmento: { seccion: "mas-alla-de-la-tarifa", parrafo: 3 } },
      { titulo: "Ingresos y jornada", fragmento: { seccion: "entre-centrales", parrafo: 3 } },
    ],
  },
  {
    nombre: "Pablo",
    tipo: "Repartidor",
    lugar: "Parque Lincoln",
    presentacion:
      "Fue entrevistado en el parque Lincoln. Su testimonio permite conocer cómo algunas empresas establecen el precio de las carreras.",
    foto: null,
    fragmentos: [{ seccion: "entre-centrales", parrafo: 2 }],
    cifras: [
      {
        valor: "≈ Bs 10",
        detalle: "Tarifa mínima que pueden manejar algunas empresas.",
        fuente: { seccion: "entre-centrales", parrafo: 2 },
        comprobar: ["tarifas mínimas que pueden rondar los Bs 10"],
      },
      {
        valor: "1 o 2 cuadras",
        detalle: "Recorridos a los que puede aplicarse esa tarifa mínima.",
        fuente: { seccion: "entre-centrales", parrafo: 2 },
        comprobar: ["una o dos cuadras"],
      },
    ],
    bloques: [{ titulo: "Las tarifas de las empresas", fragmento: { seccion: "entre-centrales", parrafo: 2 } }],
  },
];

export function getEntrevistado(nombre: string): Entrevistado {
  const e = entrevistados.find((x) => x.nombre === nombre);
  if (!e) throw new Error(`Entrevistado inexistente: ${nombre}`);
  return e;
}

/* ─────────────── Otras voces (sin nombre en el reportaje) ─────────────── */

export type Voz = {
  /** quién relata o cómo se recogió, según el propio párrafo */
  quien: string;
  fragmento: Fragmento;
  cifra?: { valor: string; comprobar: string[] };
};

export type GrupoVoces = { titulo: string; voces: Voz[] };

export const otrasVoces: GrupoVoces[] = [
  {
    titulo: "Gastos y condiciones de trabajo",
    voces: [
      { quien: "Repartidor · durante un seguimiento", fragmento: { seccion: "trabajar-sobre-dos-ruedas", parrafo: 3 } },
      {
        quien: "Repartidor · durante un seguimiento",
        fragmento: { seccion: "trabajar-sobre-dos-ruedas", parrafo: 5 },
        cifra: { valor: "Bs 18 al día", comprobar: ["Bs 18 diarios"] },
      },
      {
        quien: "Repartidor entrevistado",
        fragmento: { seccion: "entre-centrales", parrafo: 4 },
        cifra: { valor: "Bs 250–350 por jornada", comprobar: ["entre Bs 250 y Bs 350"] },
      },
    ],
  },
  {
    titulo: "Experiencias de los consumidores",
    voces: [
      {
        quien: "Consumidor",
        fragmento: { seccion: "lo-que-viven-los-consumidores", parrafo: 1 },
        cifra: { valor: "Bs 15 o Bs 10", comprobar: ["una de Bs 15 y otra de Bs 10"] },
      },
      { quien: "Grupo de amigos", fragmento: { seccion: "lo-que-viven-los-consumidores", parrafo: 2 } },
    ],
  },
  {
    titulo: "Problemas durante las entregas",
    voces: [
      { quien: "Consumidores", fragmento: { seccion: "lo-que-viven-los-consumidores", parrafo: 3 } },
      { quien: "Observación durante un acompañamiento", fragmento: { seccion: "trabajar-sobre-dos-ruedas", parrafo: 4 } },
    ],
  },
  {
    titulo: "Confianza y responsabilidad en el servicio",
    voces: [
      {
        quien: "Testimonio compartido durante la investigación",
        fragmento: { seccion: "lo-que-viven-los-consumidores", parrafo: 4 },
        cifra: { valor: "≈ Bs 5.000", comprobar: ["aproximadamente Bs 5.000"] },
      },
      { quien: "Observación durante un seguimiento", fragmento: { seccion: "el-comprobante-que-falta", parrafo: 2 } },
    ],
  },
];

/* ─────────────── Utilidades ─────────────── */

export function textoFragmento(f: Fragmento): string {
  const s = secciones.find((x) => x.id === f.seccion);
  const p = s?.parrafos[f.parrafo];
  if (!p) throw new Error(`Fragmento inexistente: ${f.seccion}[${f.parrafo}]`);
  return p;
}

/** Sección del reportaje a la que pertenece un fragmento. */
export function seccionDeFragmento(f: Fragmento) {
  return getSeccionLectura(f.seccion);
}

/** Comprobaciones de integridad: si algo no coincide con el reportaje, la compilación falla. */
export function verificarTestimonios(): void {
  const errores: string[] = [];
  const plano = (f: Fragmento) => textoPlano(textoFragmento(f));
  const nombres = entrevistados.map((e) => e.nombre.split(" ")[0]);

  for (const e of entrevistados) {
    const primerNombre = e.nombre.split(" ")[0];
    for (const f of [...e.fragmentos, ...e.bloques.map((b) => b.fragmento), ...e.cifras.map((c) => c.fuente)]) {
      if (!plano(f).includes(primerNombre)) errores.push(`«${e.nombre}» no aparece en ${f.seccion}[${f.parrafo}].`);
    }
    for (const c of e.cifras) {
      for (const t of c.comprobar) if (!plano(c.fuente).includes(t)) errores.push(`Cifra no literal (${e.nombre}): ${t}`);
    }
  }
  for (const g of otrasVoces) {
    for (const v of g.voces) {
      const t = plano(v.fragmento);
      // Una voz sin nombre no puede venir de un párrafo que identifica a alguien.
      for (const n of nombres) if (t.includes(n)) errores.push(`Voz anónima con nombre identificado (${n}): ${v.fragmento.seccion}[${v.fragmento.parrafo}]`);
      for (const c of v.cifra?.comprobar ?? []) if (!t.includes(c)) errores.push(`Cifra no literal: ${c}`);
    }
  }
  if (errores.length) throw new Error("Testimonios inconsistentes:\n- " + errores.join("\n- "));
}
