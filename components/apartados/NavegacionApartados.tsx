import Link from "next/link";
import { apartados, getApartado, n2 } from "@/content/apartados";
import { Revelar } from "@/components/motion/Revelar";

/**
 * Banda fina bajo el menú que sitúa al lector: «Apartado 03 / 05 · La voz de quienes
 * piden · Testimonios de clientes», con flechas al apartado anterior y al siguiente.
 */
export function BandaApartado({ href }: { href: string }) {
  const a = getApartado(href);
  const i = apartados.indexOf(a);
  const anterior = apartados[i - 1];
  const siguiente = apartados[i + 1];
  return (
    <nav aria-label="Apartados" className="border-b border-gris/15 bg-noche">
      <div className="gutter mx-auto flex min-h-11 max-w-[96rem] items-center justify-between gap-4 py-2 font-mono text-[0.75rem] tracking-[0.12em] uppercase">
        <p className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5 text-gris">
          <span>
            Apartado <span className="text-rojo">{n2(a.numero)}</span> / {n2(apartados.length)}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="truncate text-blanco">{a.titulo}</span>
          <span aria-hidden="true" className="hidden md:inline">
            ·
          </span>
          <span className="hidden md:inline">{a.categoria}</span>
        </p>
        <span className="flex shrink-0 items-center gap-1">
          {anterior ? (
            <Link
              href={anterior.href}
              rel="prev"
              aria-label={`Apartado anterior: ${n2(anterior.numero)} ${anterior.titulo}`}
              className="flex size-9 items-center justify-center text-gris transition-colors hover:text-blanco"
            >
              ←
            </Link>
          ) : (
            <span aria-hidden="true" className="size-9" />
          )}
          {siguiente && (
            <Link
              href={siguiente.href}
              rel="next"
              aria-label={`Apartado siguiente: ${n2(siguiente.numero)} ${siguiente.titulo}`}
              className="flex size-9 items-center justify-center text-gris transition-colors hover:text-blanco"
            >
              →
            </Link>
          )}
        </span>
      </div>
    </nav>
  );
}

/** Cierre de cada apartado: enlace grande al siguiente (el último vuelve al primero). */
export function SiguienteApartado({ href }: { href: string }) {
  const i = apartados.findIndex((x) => x.href === href);
  const ultimo = i === apartados.length - 1;
  const s = ultimo ? apartados[0] : apartados[i + 1];
  return (
    <nav aria-label="Siguiente apartado" className="border-t border-gris/15 bg-noche">
      <Revelar efecto="emerger" className="gutter mx-auto max-w-[96rem]">
        <Link href={s.href} className="group flex flex-col gap-3 py-[clamp(3rem,7vw,5rem)]">
          <span className="etiqueta text-gris">{ultimo ? "Volver al primer apartado →" : "Siguiente apartado →"}</span>
          <span className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="font-display text-[clamp(3rem,6vw,5rem)] leading-[0.8] font-extralight text-rojo transition-[font-variation-settings] duration-500 [font-variation-settings:'wght'_200] group-hover:[font-variation-settings:'wght'_800]">
              {n2(s.numero)}
            </span>
            <span className="titular text-[clamp(2.5rem,6vw,5.5rem)] text-blanco transition-colors duration-200 group-hover:text-rojo">
              {s.titulo}
            </span>
          </span>
          <span className="font-mono text-[0.8125rem] tracking-[0.12em] text-gris uppercase">{s.categoria}</span>
        </Link>
      </Revelar>
    </nav>
  );
}
