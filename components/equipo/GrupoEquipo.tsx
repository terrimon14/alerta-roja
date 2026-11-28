import Image from "next/image";
import { equipo, nombreCompleto, type Integrante } from "@/content/equipo";
import { Revelar } from "@/components/motion/Revelar";
import { TituloAnimado } from "@/components/motion/TituloAnimado";

/**
 * Equipo de investigación: una ficha por integrante.
 * - Retrato vertical 4:5, igual para todos, recortado sin deformar (object-cover).
 * - Debajo, el nombre de pila como titular y los apellidos en una segunda línea.
 * - Función y presentación solo se muestran cuando existen en content/equipo.ts.
 * Aparición: la ficha emerge y el retrato se descubre de abajo hacia arriba (Revelar,
 * que con movimiento reducido se limita a un fundido). Los efectos al pasar el cursor
 * solo mueven elementos cuando no se pide reducir el movimiento.
 */
export function GrupoEquipo({ nivelNombre = "h3" }: { nivelNombre?: "h2" | "h3" }) {
  return (
    // Móvil: 2 columnas. Tableta: 3 (la décima ficha queda centrada). Escritorio: 2 filas de 5.
    <ol className="mx-auto grid max-w-[48rem] grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 max-lg:sm:[&>li:last-child]:col-start-2 lg:max-w-none lg:grid-cols-5 lg:gap-x-5 lg:gap-y-10">
      {equipo.map((p, i) => (
        <li key={p.foto ?? nombreCompleto(p)} className="flex">
          <Revelar efecto="emerger" retardo={(i % 5) * 0.08} className="flex w-full">
            <Ficha persona={p} numero={i + 1} nivel={nivelNombre} />
          </Revelar>
        </li>
      ))}
    </ol>
  );
}

function Ficha({ persona, numero, nivel: H }: { persona: Integrante; numero: number; nivel: "h2" | "h3" }) {
  const nombre = nombreCompleto(persona);
  return (
    <article className="group relative flex w-full flex-col border border-[var(--linea)] bg-carbon/45 transition-[border-color,box-shadow,translate] duration-500 ease-[var(--ease-out)] hover:border-rojo/55 hover:shadow-[0_18px_40px_-22px_rgb(237_46_41/0.55)] motion-safe:hover:-translate-y-1">
      <Revelar efecto="revelado" className="relative aspect-[4/5] overflow-hidden bg-noche">
        {persona.foto ? (
          <Image
            src={persona.foto}
            alt={`Retrato de ${nombre}`}
            fill
            sizes="(min-width: 1536px) 17rem, (min-width: 1024px) 18vw, (min-width: 640px) 15rem, 46vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out)] motion-safe:group-hover:scale-[1.04]"
            style={{ objectPosition: persona.foco ?? "50% 28%" }}
          />
        ) : (
          <Monograma nombre={nombre} />
        )}
        {/* Velo inferior: asienta el retrato sobre la ficha y se aclara al pasar el cursor */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-noche/75 to-transparent transition-opacity duration-500 group-hover:opacity-40"
        />
        <span aria-hidden="true" className="absolute top-2.5 left-3 font-mono text-[0.75rem] tracking-[0.14em] text-blanco/80">
          {String(numero).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-rojo/80" />
      </Revelar>

      <div className="flex flex-1 flex-col gap-1.5 px-3 pt-3 pb-4 sm:px-4 sm:pb-5">
        <span
          aria-hidden="true"
          className="mb-1.5 block h-0.5 w-7 bg-rojo transition-[width] duration-500 ease-[var(--ease-out)] group-hover:w-14"
        />
        <H className="flex flex-col gap-1">
          <span className="titular text-[clamp(1.3rem,1.7vw,1.75rem)] leading-[0.95] text-balance text-blanco">
            <TituloAnimado lineas={persona.nombres} efecto="linea" retardo={0.2} />
          </span>
          <span className="font-mono text-[0.75rem] leading-snug tracking-[0.1em] text-balance text-gris uppercase sm:text-[0.8125rem]">
            {persona.apellidos}
          </span>
        </H>
        {persona.funcion && <p className="mt-1 font-mono text-[0.8125rem] text-rojo">{persona.funcion}</p>}
        {persona.bio && <p className="mt-1 text-[0.9375rem] leading-relaxed text-blanco/85">{persona.bio}</p>}
      </div>
    </article>
  );
}

/** Iniciales del nombre (sin partículas como «de», «la», «del»). */
function iniciales(nombre: string) {
  const partes = nombre.split(/\s+/).filter((p) => !/^(de|del|la|las|los|y)$/i.test(p));
  return (partes[0][0] + (partes[1]?.[0] ?? "")).toUpperCase();
}

/**
 * Sin fotografía: monograma tipográfico con las iniciales. Es un recurso gráfico
 * evidente (no simula un retrato). Se reemplaza solo al indicar `foto` en content/equipo.ts.
 */
function Monograma({ nombre }: { nombre: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-end justify-start bg-[radial-gradient(85%_65%_at_75%_10%,rgb(111_35_34/0.6),transparent_70%),linear-gradient(170deg,var(--color-carbon),var(--color-noche)_85%)] p-4"
    >
      <span className="font-display text-[clamp(4.5rem,9vw,7.5rem)] leading-[0.8] font-black text-transparent [-webkit-text-stroke:1.5px_rgb(183_186_179/0.45)]">
        {iniciales(nombre)}
      </span>
    </div>
  );
}
