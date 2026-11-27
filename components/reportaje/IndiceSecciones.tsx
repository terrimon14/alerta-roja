import Link from "next/link";
import { indiceReportaje, rutaSeccion } from "@/content/estructura";
import { Revelar } from "@/components/motion/Revelar";

/**
 * Índice del reportaje continuo para la portada: introducción, las siete
 * secciones con su título literal y la conclusión. Cada fila salta a su ancla.
 */
export function IndiceSecciones() {
  return (
    <ol className="border-t border-gris/20">
      {indiceReportaje.map((e) => {
        const seccion = e.numero !== null;
        return (
          <li key={e.id} className="border-b border-gris/20">
            <Revelar efecto="emerger">
              <Link
                href={rutaSeccion(e.id)}
                className={`group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-x-4 md:grid-cols-[5rem_minmax(0,1fr)_auto] md:gap-x-8 ${
                  seccion ? "py-6 md:py-7" : "py-4"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`font-display leading-[0.8] font-extralight transition-[font-variation-settings] duration-500 ease-[var(--ease-out)] [font-variation-settings:'wght'_200] group-hover:[font-variation-settings:'wght'_800] ${
                    seccion ? "text-[clamp(2.25rem,4vw,3.5rem)] text-rojo" : "text-[1.5rem] text-gris/60"
                  }`}
                >
                  {seccion ? String(e.numero).padStart(2, "0") : "—"}
                </span>
                {seccion ? (
                  <span className="titular text-[clamp(1.5rem,2.6vw,2.375rem)] leading-[0.95] text-blanco transition-colors duration-200 group-hover:text-rojo">
                    {e.etiqueta}
                  </span>
                ) : (
                  <span className="etiqueta text-gris transition-colors duration-200 group-hover:text-blanco">{e.etiqueta}</span>
                )}
                <span aria-hidden="true" className="text-rojo transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Revelar>
          </li>
        );
      })}
    </ol>
  );
}
