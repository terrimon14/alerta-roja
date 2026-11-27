import type { ReactNode } from "react";

type Props = {
  titulo: string;
  children?: ReactNode;
  /** dónde se completa (ruta de archivo para el equipo) */
  archivo?: string;
  tono?: "noche" | "papel";
  className?: string;
  /** relación de aspecto opcional para reservar el espacio de un video o una foto */
  aspecto?: string;
};

/**
 * Espacio claramente identificado para contenido que el equipo aún no entregó.
 * Nunca se reemplaza con contenido inventado.
 */
export function Pendiente({ titulo, children, archivo, tono = "noche", className = "", aspecto }: Props) {
  const papel = tono === "papel";
  return (
    <div
      role="note"
      style={aspecto ? { aspectRatio: aspecto } : undefined}
      className={`relative flex flex-col justify-center gap-3 border border-dashed p-6 md:p-8 ${
        papel ? "border-carbon/50 text-carbon" : "border-gris/50 text-blanco"
      } ${className}`}
    >
      <span className={`etiqueta flex items-center gap-2 ${papel ? "text-rojo-oscuro" : "text-rojo"}`}>
        <span aria-hidden="true" className={`inline-block size-2.5 ${papel ? "bg-rojo-oscuro" : "bg-rojo"}`} />
        Pendiente
      </span>
      <p className="titular text-[clamp(1.6rem,3vw,2.2rem)]">{titulo}</p>
      {children && <div className={`max-w-[52ch] text-base ${papel ? "text-carbon/85" : "text-gris"}`}>{children}</div>}
      {archivo && (
        <p className={`font-mono text-[0.875rem] ${papel ? "text-carbon/75" : "text-gris"}`}>
          Se completa en <code className="break-all">{archivo}</code>
        </p>
      )}
    </div>
  );
}
