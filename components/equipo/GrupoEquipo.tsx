import Image from "next/image";
import { equipo, type Integrante } from "@/content/equipo";
import { Revelar } from "@/components/motion/Revelar";
import { TituloAnimado } from "@/components/motion/TituloAnimado";

/**
 * Equipo de investigación: un perfil por integrante.
 * - Con foto: retrato real (next/image).
 * - Sin foto: silueta provisional claramente rotulada «Foto provisional».
 * Función y presentación solo se muestran cuando existen en content/equipo.ts.
 */
export function GrupoEquipo({ nivelNombre = "h3" }: { nivelNombre?: "h2" | "h3" }) {
  const provisionales = equipo.filter((p) => !p.foto).length;
  return (
    <div className="flex flex-col gap-10">
      {provisionales > 0 && (
        <p className="flex max-w-[64ch] items-start gap-3 font-mono text-[0.875rem] leading-relaxed text-gris">
          <span aria-hidden="true" className="mt-1.5 inline-block size-2.5 shrink-0 bg-rojo" />
          Las imágenes marcadas como «Foto provisional» son siluetas de marcador de posición, no fotografías de los
          integrantes. Se reemplazarán por los retratos reales.
        </p>
      )}
      <ol className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-5">
        {equipo.map((p, i) => (
          <li key={p.nombre}>
            <Revelar efecto="emerger" retardo={(i % 5) * 0.07}>
              <Perfil persona={p} numero={i + 1} nivel={nivelNombre} />
            </Revelar>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Perfil({ persona, numero, nivel: H }: { persona: Integrante; numero: number; nivel: "h2" | "h3" }) {
  return (
    <article className="group flex flex-col gap-4 transition-transform duration-500 ease-[var(--ease-out)] motion-safe:hover:-translate-y-1.5">
      <Revelar efecto="revelado" className="relative aspect-[3/4] overflow-hidden bg-carbon">
        {persona.foto ? (
          <Image
            src={persona.foto}
            alt={`Retrato de ${persona.nombre}`}
            fill
            sizes="(min-width: 1024px) 18vw, 50vw"
            className="object-cover grayscale transition-[filter,transform] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03] group-hover:grayscale-0"
            style={{ objectPosition: persona.foco ?? "50% 30%" }}
          />
        ) : (
          <SiluetaProvisional />
        )}
        {/* Marco rojo que aparece al pasar el cursor */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border-2 border-rojo opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="absolute top-3 left-3 font-mono text-[0.8125rem] text-blanco/80">{String(numero).padStart(2, "0")}</span>
        {!persona.foto && (
          <span className="etiqueta absolute right-0 bottom-0 left-0 bg-noche/85 px-3 py-2 text-center text-[0.75rem] text-gris">
            Foto provisional
          </span>
        )}
      </Revelar>
      <div className="flex flex-col gap-2 border-t-2 border-rojo pt-3">
        <H className="titular text-[clamp(1.375rem,2.2vw,2.125rem)] leading-[0.92] text-blanco">
          <TituloAnimado lineas={persona.nombre} efecto="linea" retardo={0.2} />
        </H>
        {persona.funcion && <p className="font-mono text-[0.875rem] text-gris">{persona.funcion}</p>}
        {persona.bio && <p className="text-base leading-relaxed text-blanco/85">{persona.bio}</p>}
      </div>
    </article>
  );
}

/** Silueta neutra de busto: marcador de posición, no representa a nadie. */
function SiluetaProvisional() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_15%,rgb(111_35_34/0.55),transparent_70%),linear-gradient(180deg,var(--color-carbon),var(--color-noche))]">
      <svg
        viewBox="0 0 300 400"
        role="img"
        aria-label="Imagen provisional: silueta de marcador de posición"
        className="absolute inset-0 size-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
        preserveAspectRatio="xMidYMax slice"
      >
        <g fill="#B7BAB3" fillOpacity="0.16">
          <ellipse cx="150" cy="158" rx="58" ry="68" />
          <path d="M150 238c-70 0-118 40-128 110l-4 52h264l-4-52c-10-70-58-110-128-110z" />
        </g>
      </svg>
    </div>
  );
}
