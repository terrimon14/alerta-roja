import { Fragment, type ReactNode } from "react";
import { introduccion } from "@/content/reportaje";
import { INTRO_ID, seccionesLectura, type Inserto, type SeccionLectura } from "@/content/estructura";
import { fotos, type FotoId } from "@/content/fotos";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { FotoEditorial } from "@/components/ui/FotoEditorial";
import { Difuminado } from "@/components/motion/Difuminado";
import { Filete } from "@/components/motion/Filete";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { Destacado } from "./Destacado";
import { DesgloseCasos } from "./DesgloseCasos";
import { CifrasContexto } from "./CifrasContexto";

const TOTAL = seccionesLectura.length;
/** Margen para que el ancla no quede bajo el menú (y, en móvil, bajo la barra del índice). */
const ANCLA = "scroll-mt-16 lg:scroll-mt-6";

/**
 * Texto completo del reportaje en una sola lectura continua:
 * introducción y las siete secciones temáticas, en el orden del documento.
 * Intercala fotos, frases destacadas literales y gráficos según content/estructura.ts.
 */
export function CuerpoReportaje() {
  return (
    <div className="text-carbon">
      <section id={INTRO_ID} aria-label="Introducción" className={ANCLA}>
        <p className="etiqueta mx-auto mb-8 flex max-w-[42rem] items-center gap-3 text-rojo-oscuro">
          <span aria-hidden="true" className="inline-block size-2.5 bg-rojo-oscuro" />
          Introducción
        </p>
        <div className="prosa mx-auto max-w-[42rem]">
          {introduccion.map((p, i) => (
            <p key={i} className={i === 0 ? "entradilla" : undefined}>
              <TextoConGlosario texto={p} />
            </p>
          ))}
        </div>
      </section>

      {seccionesLectura.map((s) => (
        <Seccion key={s.id} s={s} />
      ))}
    </div>
  );
}

function Seccion({ s }: { s: SeccionLectura }) {
  return (
    <section id={s.id} aria-labelledby={`t-${s.id}`} className={`${ANCLA} mt-[clamp(5rem,11vw,9rem)]`}>
      {/* Entrada de sección: el filete se traza, el número aparece y el título sube desde una máscara */}
      <header className="relative mx-auto mb-10 flex max-w-[52rem] flex-col gap-5 pt-6 md:mb-14">
        <Filete className="absolute inset-x-0 top-0 h-0.5 bg-carbon" />
        <Difuminado as="p" className="flex items-baseline gap-3">
          <span className="sr-only">
            Sección {s.numero} de {TOTAL}
          </span>
          <span aria-hidden="true" className="font-display text-[clamp(3.5rem,7vw,5.5rem)] leading-[0.8] font-extralight text-rojo">
            {String(s.numero).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="font-mono text-[0.8125rem] tracking-[0.12em] text-carbon/60">
            / {String(TOTAL).padStart(2, "0")}
          </span>
        </Difuminado>
        <h2 id={`t-${s.id}`} className="titular text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.92] text-carbon">
          <TituloAnimado lineas={s.titulo} efecto="linea" retardo={0.15} />
        </h2>
      </header>

      {s.foto && <FotoApertura foto={s.foto} />}

      <div className="prosa mx-auto max-w-[42rem]">
        {s.parrafos.map((p, i) => (
          <Fragment key={i}>
            <p>
              <TextoConGlosario texto={p} />
            </p>
            {s.insertos.filter((ins) => ins.despuesDe === i).map((ins, k) => (
              <Fragment key={k}>{renderInserto(ins)}</Fragment>
            ))}
          </Fragment>
        ))}
      </div>
    </section>
  );
}

/** Foto grande al abrir la sección. Las verticales no se estiran: se muestran en su formato. */
function FotoApertura({ foto }: { foto: FotoId }) {
  const f = fotos[foto];
  const vertical = f.height > f.width;
  return vertical ? (
    <FotoEditorial
      foto={foto}
      aspecto="4 / 5"
      sizes="(min-width: 768px) 28rem, 100vw"
      tono="papel"
      className="mx-auto mb-12 max-w-[28rem] md:mb-16"
    />
  ) : (
    <FotoEditorial
      foto={foto}
      aspecto="16 / 9"
      sizes="(min-width: 1280px) 64rem, (min-width: 1024px) 70vw, 100vw"
      tono="papel"
      className="mx-auto mb-12 max-w-[64rem] md:mb-16"
    />
  );
}

function renderInserto(ins: Inserto): ReactNode {
  switch (ins.tipo) {
    case "destacado":
      return <Destacado texto={ins.texto} />;
    case "desglose-mandil":
      return <DesgloseCasos />;
    case "cifras-contexto":
      return <CifrasContexto />;
    case "foto":
      return (
        <FotoEditorial
          foto={ins.foto}
          aspecto="3 / 2"
          sizes="(min-width: 1280px) 58rem, (min-width: 1024px) 50rem, 100vw"
          tono="papel"
          className="my-16 xl:-mx-16 2xl:-mx-28"
        />
      );
  }
}
