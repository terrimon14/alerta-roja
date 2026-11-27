import Image from "next/image";
import type { ReactNode } from "react";
import { fotos, type FotoId } from "@/content/fotos";
import { Profundidad } from "@/components/motion/Profundidad";
import { Difuminado } from "@/components/motion/Difuminado";
import { TituloAnimado, type EfectoTitulo, type LineaTitulo } from "@/components/motion/TituloAnimado";

type Props = {
  etiqueta: string;
  /** titular estático (cuando no se usa `animado`) */
  titulo?: ReactNode;
  /** titular animado al cargar: líneas y efecto tipográfico propio de cada página */
  animado?: { lineas: string | LineaTitulo[]; efecto: EfectoTitulo };
  entradilla?: ReactNode;
  foto?: FotoId;
  children?: ReactNode;
};

/**
 * Apertura de las páginas de sección: titular grande sobre fotografía oscurecida.
 * Si no hay foto, queda sobre negro azulado. Con `animado`, el titular entra con su
 * efecto tipográfico y el antetítulo y la entradilla aparecen con desenfoque escalonado.
 */
export function CabeceraPagina({ etiqueta, titulo, animado, entradilla, foto, children }: Props) {
  const f = foto ? fotos[foto] : null;
  return (
    <header className="relative isolate overflow-hidden bg-noche">
      {f && (
        <Profundidad className="-z-10">
          <Image
            src={f.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="entrada-foto object-cover opacity-45 grayscale-[35%]"
            style={{ objectPosition: f.foco }}
          />
        </Profundidad>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(0_3_7/0.35)_0%,rgb(0_3_7/0.55)_55%,var(--color-noche)_100%)]"
      />
      <div className="gutter mx-auto flex min-h-[min(72svh,46rem)] max-w-[96rem] flex-col justify-end gap-6 pt-24 pb-[clamp(3rem,7vw,6rem)]">
        {animado ? (
          <>
            <Difuminado as="p" alCargar className="etiqueta text-rojo">
              {etiqueta}
            </Difuminado>
            <h1 className="titular text-[clamp(3.5rem,11vw,10rem)] text-blanco">
              <TituloAnimado lineas={animado.lineas} efecto={animado.efecto} alCargar retardo={0.2} />
            </h1>
            {entradilla && (
              <Difuminado alCargar retardo={0.9} className="max-w-[56ch] text-[clamp(1.1875rem,1.4vw,1.375rem)] leading-relaxed text-blanco/90">
                {entradilla}
              </Difuminado>
            )}
            {children && (
              <Difuminado alCargar retardo={1.05}>
                {children}
              </Difuminado>
            )}
          </>
        ) : (
          <>
            <p className="etiqueta entrada-suave text-rojo">{etiqueta}</p>
            <h1 className="titular entrada-titular text-[clamp(3.5rem,11vw,10rem)] text-blanco">{titulo}</h1>
            {entradilla && (
              <div className="entrada-suave max-w-[56ch] text-[clamp(1.1875rem,1.4vw,1.375rem)] leading-relaxed text-blanco/90">
                {entradilla}
              </div>
            )}
            {children}
          </>
        )}
      </div>
    </header>
  );
}
