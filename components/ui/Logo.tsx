import Image from "next/image";
import { logo } from "@/content/fotos";

type Props = { size?: number; conTexto?: boolean; className?: string; priority?: boolean };

/** Logo de Alerta Roja tal como lo entregó el equipo (sin modificaciones). */
export function Logo({ size = 36, conTexto = true, className = "", priority = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src={logo.src}
        width={size}
        height={Math.round((size * logo.height) / logo.width)}
        alt={conTexto ? "" : logo.alt}
        priority={priority}
        className="shrink-0"
      />
      {conTexto && (
        <span className="titular text-[1.35rem] leading-none tracking-[0.04em] text-blanco">
          Alerta Roja
        </span>
      )}
    </span>
  );
}
