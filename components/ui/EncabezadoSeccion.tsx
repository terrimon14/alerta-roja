import type { ReactNode } from "react";
import { Revelar } from "@/components/motion/Revelar";
import { Difuminado } from "@/components/motion/Difuminado";
import { TituloAnimado, type EfectoTitulo, type LineaTitulo } from "@/components/motion/TituloAnimado";

type Props = {
  etiqueta: string;
  /** titular estático (cuando no se usa `animado`) */
  titulo?: ReactNode;
  /** titular animado: líneas de texto y efecto tipográfico */
  animado?: { lineas: string | LineaTitulo[]; efecto: EfectoTitulo };
  id?: string;
  tono?: "noche" | "papel";
  as?: "h1" | "h2";
  className?: string;
};

/**
 * Antetítulo en mono + titular display. Usado en las secciones de la portada.
 * Con `animado`, el titular entra con su efecto tipográfico al llegar a la pantalla
 * y el antetítulo aparece con desenfoque; sin él, todo el bloque emerge junto.
 */
export function EncabezadoSeccion({ etiqueta, titulo, animado, id, tono = "noche", as: H = "h2", className = "" }: Props) {
  const papel = tono === "papel";
  const antetitulo = (
    <>
      <span aria-hidden="true" className={`inline-block size-3 ${papel ? "bg-rojo-oscuro" : "bg-rojo"}`} />
      {etiqueta}
    </>
  );
  const claseEtiqueta = `etiqueta flex items-center gap-3 ${papel ? "text-rojo-oscuro" : "text-rojo"}`;
  const claseTitulo = `titular text-[clamp(3rem,8vw,7rem)] ${papel ? "text-carbon" : "text-blanco"}`;

  if (animado) {
    return (
      <div className={`flex flex-col gap-4 ${className}`}>
        <Difuminado as="p" className={claseEtiqueta}>
          {antetitulo}
        </Difuminado>
        <H id={id} className={claseTitulo}>
          <TituloAnimado lineas={animado.lineas} efecto={animado.efecto} retardo={0.1} />
        </H>
      </div>
    );
  }

  return (
    <Revelar efecto="emerger" className={`flex flex-col gap-4 ${className}`}>
      <p className={claseEtiqueta}>{antetitulo}</p>
      <H id={id} className={claseTitulo}>
        {titulo}
      </H>
    </Revelar>
  );
}
