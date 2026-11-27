import Image from "next/image";
import { fotos, type FotoId } from "@/content/fotos";
import { Revelar } from "@/components/motion/Revelar";

type Props = {
  foto: FotoId;
  /** relación de aspecto del recorte, p. ej. "4 / 5" */
  aspecto?: string;
  sizes: string;
  pie?: string;
  className?: string;
  tono?: "noche" | "papel";
  priority?: boolean;
  revelar?: boolean;
  /** nota visible bajo la foto, p. ej. «Imagen de referencia» */
  nota?: string;
};

/** Fotografía con recorte editorial, pie y crédito. Optimizada con next/image. */
export function FotoEditorial({
  foto,
  aspecto,
  sizes,
  pie,
  className = "",
  tono = "noche",
  priority,
  revelar = true,
  nota,
}: Props) {
  const f = fotos[foto];
  const imagen = (
    <div
      className="relative w-full overflow-hidden bg-carbon"
      style={{ aspectRatio: aspecto ?? `${f.width} / ${f.height}` }}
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
      <figcaption className={`mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 font-mono text-[0.8125rem] leading-relaxed ${textoPie}`}>
        {pie && <span className="max-w-[60ch]">{pie}</span>}
        <span>
          {nota ? `${nota} · ` : ""}
          Foto: {f.credito ?? "crédito pendiente"}
        </span>
      </figcaption>
    </figure>
  );
}
