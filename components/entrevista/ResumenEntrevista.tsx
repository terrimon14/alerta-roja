import Image from "next/image";
import Link from "next/link";
import {
  bloques,
  comparacionVehiculos,
  fuente,
  mensajeFinal,
  presentacion,
  type BloqueOficio,
} from "@/content/resumen-entrevista";
import { fotos } from "@/content/fotos";
import { FotoEditorial } from "@/components/ui/FotoEditorial";
import { Difuminado } from "@/components/motion/Difuminado";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { Revelar } from "@/components/motion/Revelar";
import { Filete } from "@/components/motion/Filete";
import { Profundidad } from "@/components/motion/Profundidad";

/*
 * Resumen de la entrevista con José Serpa (Detrás del casco): ficha del entrevistado,
 * los dos bloques temáticos, la comparación bicicleta / motocicleta y el mensaje final.
 * Antes estaba en «Desde adentro»; ese apartado es del infiltrado.
 */

const n2 = (n: number) => String(n).padStart(2, "0");
const AVISO_FOTO = "Imagen de apoyo sobre el trabajo de delivery. No corresponde a José Serpa.";

export function ResumenEntrevista() {
  return (
    <>
      <Ficha />
      {bloques.map((b, i) => (
        <Bloque key={b.id} bloque={b} tono={i % 2 === 0 ? "papel" : "carbon"} />
      ))}
      <MensajeFinal />
    </>
  );
}

/** Ficha del entrevistado y aviso sobre el resumen (el video está arriba, en la presentación). */
function Ficha() {
  const datos = [
    { etiqueta: "Entrevistado", valor: fuente.entrevistado },
    { etiqueta: "Oficio", valor: fuente.oficio },
    { etiqueta: "Edad", valor: fuente.edad },
    { etiqueta: "Experiencia", valor: fuente.experiencia },
    { etiqueta: "Lugar", valor: fuente.lugar },
    { etiqueta: "Formato", valor: fuente.formato },
  ];
  return (
    <section aria-labelledby="t-fuente" className="bg-noche">
      <div className="gutter mx-auto grid max-w-[96rem] items-start gap-10 py-[clamp(4rem,8vw,6rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="flex flex-col gap-7">
          <Difuminado as="p" className="etiqueta flex items-center gap-3 text-rojo">
            <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
            La fuente
          </Difuminado>
          <h2 id="t-fuente" className="titular text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] text-blanco">
            <TituloAnimado lineas={[{ texto: "Lo que cuenta" }, { texto: "un repartidor", className: "text-rojo" }]} efecto="linea" />
          </h2>
          <dl className="grid grid-cols-2 gap-px bg-gris/15 sm:grid-cols-3">
            {datos.map((d, i) => (
              <Difuminado key={d.etiqueta} retardo={i * 0.06} className="flex flex-col gap-1.5 bg-noche p-4">
                <dt className="font-mono text-[0.75rem] tracking-[0.12em] text-gris uppercase">{d.etiqueta}</dt>
                <dd className="font-display text-[1.25rem] leading-tight font-bold text-blanco uppercase">{d.valor}</dd>
              </Difuminado>
            ))}
          </dl>
          <Difuminado as="p" retardo={0.2} className="max-w-[60ch] text-[1.125rem] leading-relaxed text-blanco/85">
            {presentacion}
          </Difuminado>
        </div>

        <div className="flex flex-col gap-5">
          <FotoEditorial foto="enMoto" aspecto="3 / 2" sizes="(min-width: 1024px) 34vw, 100vw" tono="noche" pie={AVISO_FOTO} />
          <Revelar efecto="emerger" as="aside" className="flex flex-col gap-2 border-l-4 border-rojo pl-5">
            <p className="etiqueta text-gris">Sobre este apartado</p>
            <p className="text-[1rem] leading-relaxed text-blanco/85">
              Los textos resumen la entrevista en video con José Serpa; no son citas textuales. Las fotografías son imágenes de
              apoyo sobre el trabajo de delivery: ninguna corresponde a él.
            </p>
          </Revelar>
        </div>
      </div>
    </section>
  );
}

/**
 * Bloque temático compacto: los temas en una columna de lectura y, al lado, una pareja de
 * fotografías medianas (fija al desplazarse en escritorio; en móvil, dos fotos en fila).
 */
function Bloque({ bloque: b, tono }: { bloque: BloqueOficio; tono: "papel" | "carbon" }) {
  const papel = tono === "papel";
  const fotosBloque = [b.foto, b.fotoSecundaria].filter((f): f is NonNullable<typeof f> => !!f);
  return (
    <section
      id={b.id}
      aria-labelledby={`t-${b.id}`}
      className={`scroll-mt-16 ${papel ? "bg-blanco text-carbon" : "bg-carbon text-blanco"}`}
    >
      <div className="gutter mx-auto flex max-w-[96rem] flex-col gap-[clamp(2.5rem,5vw,4rem)] py-[clamp(4rem,8vw,6.5rem)]">
        {/* Encabezado del bloque */}
        <header className="relative grid items-end gap-4 pt-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8">
          <Filete className={`absolute inset-x-0 top-0 h-0.5 ${papel ? "bg-carbon" : "bg-blanco/60"}`} />
          <Difuminado as="p" className="font-display text-[clamp(3.5rem,7vw,6rem)] leading-[0.8] font-extralight text-rojo">
            <span className="sr-only">Parte </span>
            {n2(b.numero)}
          </Difuminado>
          <h2 id={`t-${b.id}`} className="titular max-w-[24ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.92]">
            <TituloAnimado lineas={b.titulo} efecto="linea" retardo={0.1} />
          </h2>
        </header>

        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          {/* Fotografías del bloque: medianas, acompañan la lectura */}
          <div className="flex w-full flex-col gap-3 lg:order-2 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:max-w-[26rem] lg:self-start lg:justify-self-end">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {fotosBloque.map((f) => (
                <FotoEditorial
                  key={f}
                  foto={f}
                  aspecto="1 / 1"
                  aspectoLg="3 / 2"
                  sizes="(min-width: 1024px) 26rem, 50vw"
                  tono={papel ? "papel" : "noche"}
                />
              ))}
            </div>
            <p className={`font-mono text-[0.75rem] leading-relaxed ${papel ? "text-carbon/70" : "text-gris"}`}>
              Imágenes de apoyo sobre el trabajo de delivery. No corresponden a José Serpa.
            </p>
          </div>

          {/* Temas */}
          <div className="flex flex-col gap-10 lg:order-1">
            {b.temas.map((t, i) => (
              <Tema key={t.titulo} tema={t} indice={i} papel={papel} />
            ))}
          </div>
        </div>

        {b.id === "vehiculos-y-clientes" && <Vehiculos />}
      </div>
    </section>
  );
}

function Tema({ tema, indice, papel }: { tema: BloqueOficio["temas"][number]; indice: number; papel: boolean }) {
  const sobreprecios = tema.titulo === "Sobreprecios y mala reputación";
  return (
    <Revelar efecto="emerger" retardo={indice * 0.05} as="article" className="flex flex-col gap-4">
      <p className={`font-mono text-[0.8125rem] tracking-[0.12em] uppercase ${papel ? "text-rojo-oscuro" : "text-rojo"}`}>
        {String.fromCharCode(97 + indice)} ·
      </p>
      <h3 className="titular text-[clamp(1.875rem,3vw,2.75rem)] leading-[0.92]">{tema.titulo}</h3>
      {tema.parrafos.map((p, i) => (
        <p
          key={i}
          className={`max-w-[56ch] font-serif text-[clamp(1.125rem,1.2vw,1.3125rem)] leading-[1.7] ${papel ? "text-carbon/90" : "text-blanco/90"}`}
        >
          {p}
        </p>
      ))}
      {sobreprecios && (
        <Link
          href="/radiografia-del-cobro"
          className={`etiqueta group inline-flex min-h-11 items-center gap-2 self-start underline decoration-rojo underline-offset-4 ${
            papel ? "text-carbon" : "text-blanco"
          }`}
        >
          Cómo se forma un sobreprecio: Radiografía del cobro
          <span aria-hidden="true" className="text-rojo transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Link>
      )}
    </Revelar>
  );
}

/** Bicicleta frente a motocicleta: lo que el resumen señala de cada una. */
function Vehiculos() {
  const columnas = [
    { nombre: "Bicicleta", datos: comparacionVehiculos.bicicleta, dibujo: <Bicicleta /> },
    { nombre: "Motocicleta", datos: comparacionVehiculos.motocicleta, dibujo: <Motocicleta /> },
  ];
  return (
    <figure className="flex flex-col gap-5">
      <figcaption className="etiqueta text-rojo">Bicicleta frente a motocicleta</figcaption>
      <div className="grid gap-px bg-gris/20 md:grid-cols-2">
        {columnas.map((c, i) => (
          <Revelar efecto="emerger" retardo={i * 0.12} key={c.nombre} className="flex flex-col gap-6 bg-noche p-6 md:p-8">
            <div className="flex items-center justify-between gap-6">
              <h3 className="titular text-[clamp(2rem,3.5vw,3rem)] text-blanco">{c.nombre}</h3>
              <div className="w-28 shrink-0 text-blanco md:w-36">{c.dibujo}</div>
            </div>
            <ul className="flex flex-col gap-3">
              {c.datos.a_favor.map((d) => (
                <li key={d} className="flex items-baseline gap-3 text-[1.0625rem] text-blanco/90">
                  <span aria-hidden="true" className="font-mono text-gris">+</span>
                  <span className="sr-only">A favor:</span>
                  {d}
                </li>
              ))}
              {c.datos.en_contra.map((d) => (
                <li key={d} className="flex items-baseline gap-3 text-[1.0625rem] text-blanco/90">
                  <span aria-hidden="true" className="font-mono text-rojo">−</span>
                  <span className="sr-only">En contra:</span>
                  {d}
                </li>
              ))}
            </ul>
          </Revelar>
        ))}
      </div>
      <p className="font-mono text-[0.75rem] text-gris">Ilustraciones gráficas. Se muestran a favor (+) y en contra (−) según el relato.</p>
    </figure>
  );
}

function Bicicleta() {
  return (
    <svg viewBox="0 0 120 70" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="24" cy="48" r="18" />
      <circle cx="96" cy="48" r="18" />
      <path d="M24 48l22-28h34l16 28M46 20l14 28h-36M60 48l20-28" />
      <path d="M42 14h12M78 12h10l-6 8" stroke="#ED2E29" />
    </svg>
  );
}

function Motocicleta() {
  return (
    <svg viewBox="0 0 120 70" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="22" cy="50" r="15" />
      <circle cx="98" cy="50" r="15" />
      <path d="M22 50l18-18h30l12 18H52L40 32M82 50l-8-26h12" />
      <path d="M46 26h20l6 6H44z" />
      <rect x="30" y="8" width="22" height="18" rx="2" stroke="#ED2E29" />
    </svg>
  );
}

/** Cierre visual: el mensaje final de empatía y respeto. */
function MensajeFinal() {
  const f = fotos.mochila;
  return (
    <section aria-labelledby="t-mensaje" className="relative isolate overflow-hidden bg-noche text-blanco">
      <Profundidad className="-z-20">
        <Image src={f.src} alt="" fill sizes="100vw" className="object-cover opacity-30 grayscale-[40%]" style={{ objectPosition: f.foco }} />
      </Profundidad>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-noche)_0%,rgb(0_3_7/0.7)_40%,rgb(0_3_7/0.85)_100%)]"
      />
      <div className="gutter mx-auto flex min-h-[min(70svh,40rem)] max-w-[96rem] flex-col justify-center gap-8 py-[clamp(4rem,9vw,7rem)]">
        <Difuminado as="p" className="etiqueta flex items-center gap-3 text-rojo">
          <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
          {mensajeFinal.titulo}
        </Difuminado>
        <h2 id="t-mensaje" className="titular text-[clamp(3.25rem,10vw,9rem)] leading-[0.85]">
          <TituloAnimado
            lineas={[{ texto: "Empatía" }, { texto: "y buen trato", className: "text-rojo" }]}
            efecto="caida"
            escalon={0.4}
          />
        </h2>
        <div className="grid max-w-[64rem] gap-6 md:grid-cols-2 md:gap-12">
          {mensajeFinal.parrafos.map((p, i) => (
            <Difuminado as="p" key={i} retardo={0.3 + i * 0.15} className="font-serif text-[clamp(1.25rem,1.6vw,1.5rem)] leading-[1.55] text-blanco/90">
              {p}
            </Difuminado>
          ))}
        </div>
        <Difuminado retardo={0.6} className="font-mono text-[0.8125rem] text-gris">
          Resumen de la entrevista en video con José Serpa.
        </Difuminado>
      </div>
    </section>
  );
}
