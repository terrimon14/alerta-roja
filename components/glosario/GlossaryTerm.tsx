"use client";

import { useId, useRef } from "react";
import { useGlosario } from "./GlossaryProvider";

/**
 * Palabra marcada en el PDF original. Conserva el texto exacto del informe;
 * solo agrega el subrayado rojo y la ventana con la definición.
 */
export function GlossaryTerm({ id, children }: { id: string; children: string }) {
  const { abierto, abrir } = useGlosario();
  const instancia = useId();
  const ref = useRef<HTMLButtonElement>(null);
  const expandido = abierto?.instancia === instancia;
  const porTeclado = useRef(false);

  return (
    <button
      ref={ref}
      type="button"
      className="termino-glosario"
      aria-expanded={expandido}
      aria-haspopup="dialog"
      aria-controls={expandido ? "ventana-glosario" : undefined}
      data-glosario-termino=""
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") porTeclado.current = true;
      }}
      onClick={(e) => {
        // detail === 0 → activado con teclado
        const teclado = porTeclado.current || e.detail === 0;
        porTeclado.current = false;
        if (ref.current) abrir(id, ref.current, instancia, teclado);
      }}
    >
      {children}
    </button>
  );
}
