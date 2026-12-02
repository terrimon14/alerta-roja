import Image from "next/image";
import { fotos, type FotoId } from "@/content/fotos";
import { Revelar } from "@/components/motion/Revelar";

type Props = {
  foto: FotoId;
  /** relación de aspecto del recorte, p. ej. "4 / 5" */
  aspecto?: string;
  /** recorte distinto desde 1024 px (escritorio); si falta, se usa `aspecto` */
  aspectoLg?: string;
  sizes: string;
  /** pie de foto en este uso; si falta, se usa el de content/fotos.ts */
  pie?: string;
  className?: string;
  tono?: "noche" | "papel";
  priority?: boolean;
  revelar?: boolean;
  /** nota visible bajo la foto, p. ej. «Imagen de referencia» */
  nota?: string;
  /** autor de la foto en este uso; tiene prioridad sobre el crédito de content/fotos.ts */
  credito?: string;
};

/** Fotografía con recorte editorial, pie y crédito. Optimizada con next/image. */
export function FotoEditorial({
  foto,
  aspecto,
  aspectoLg,
  sizes,
  pie: pieUso,
  className = "",
  tono = "noche",
  priority,
  revelar = true,
  nota,
  credito: creditoUso,
}: Props) {
  const f = fotos[foto];
  const pie = pieUso ?? f.pie;
  const credito = creditoUso ?? f.credito;
  const imagen = (
    <div
      // Con dos recortes, ambos van como variables CSS: un aspect-ratio en línea anularía la clase lg:
      className={`relative w-full overflow-hidden bg-carbon ${aspectoLg ? "[aspect-ratio:var(--aspecto)] lg:[aspect-ratio:var(--aspecto-lg)]" : ""}`}
      style={
        aspectoLg
          ? { ["--aspecto" as string]: aspecto ?? `${f.width} / ${f.height}`, ["--aspecto-lg" as string]: aspectoLg }
          : { aspectRatio: aspecto ?? `${f.width} / ${f.height}` }
      }
    >
      <Image
        src={f.src}
        alt={f.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: f.foco }}
      />
    </div>
  );
  const textoPie = tono === "papel" ? "text-carbon/80" : "text-gris";
  return (
    <figure className={className}>
      {revelar ? <Revelar efecto="revelado">{imagen}</Revelar> : imagen}
      {/* Pie y crédito: los de content/fotos.ts, iguales en todas las apariciones de la foto */}
      {(pie || nota || credito) && (
        <figcaption className={`mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 font-mono text-[0.8125rem] leading-relaxed ${textoPie}`}>
          {pie && <span className="max-w-[60ch]">{pie}</span>}
          {(nota || credito) && (
            <span>
              {nota}
              {nota && credito ? " · " : ""}
              {credito && `Fotografía: ${credito}`}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
