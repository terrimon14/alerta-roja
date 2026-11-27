import { Fragment } from "react";
import { GlossaryTerm } from "./GlossaryTerm";

const MARCA = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;

/**
 * Convierte el texto original del informe en nodos, transformando cada marca
 * [[texto|id]] en una palabra interactiva del glosario. El texto no se modifica.
 */
export function TextoConGlosario({ texto }: { texto: string }) {
  const partes: React.ReactNode[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(MARCA)) {
    const i = m.index ?? 0;
    if (i > ultimo) partes.push(texto.slice(ultimo, i));
    partes.push(
      <GlossaryTerm key={i} id={m[2]}>
        {m[1]}
      </GlossaryTerm>,
    );
    ultimo = i + m[0].length;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return <Fragment>{partes}</Fragment>;
}
