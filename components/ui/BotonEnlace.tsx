import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variante = "rojo" | "contorno" | "contorno-papel";

const estilos: Record<Variante, string> = {
  rojo: "bg-rojo text-noche hover:bg-blanco",
  contorno: "border border-blanco/70 text-blanco hover:border-rojo hover:bg-rojo hover:text-noche",
  "contorno-papel": "border border-carbon text-carbon hover:border-rojo-oscuro hover:bg-rojo-oscuro hover:text-blanco",
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  children: ReactNode;
  variante?: Variante;
  className?: string;
  externo?: boolean;
};

/** Botón de llamada a la acción. Texto en mayúsculas, flecha que avanza al pasar el cursor. */
export function BotonEnlace({ children, variante = "rojo", className = "", externo, ...rest }: Props) {
  const clases = `group etiqueta inline-flex min-h-12 items-center gap-3 px-5 py-3 text-[0.875rem] font-medium tracking-[0.14em] transition-colors duration-200 ${estilos[variante]} ${className}`;
  const flecha = (
    <span
      aria-hidden="true"
      className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
    >
      {externo ? "↗" : "→"}
    </span>
  );
  if (externo) {
    return (
      <a href={String(rest.href)} target="_blank" rel="noopener noreferrer" className={clases}>
        {children}
        {flecha}
        <span className="sr-only">(se abre en una pestaña nueva)</span>
      </a>
    );
  }
  return (
    <Link {...rest} className={clases}>
      {children}
      {flecha}
    </Link>
  );
}
