import { Revelar } from "@/components/motion/Revelar";

/** Frase literal del informe destacada en el flujo de lectura. */
export function Destacado({ texto }: { texto: string }) {
  return (
    <Revelar efecto="emerger" as="blockquote" className="my-16 border-l-4 border-rojo py-2 pl-6 md:pl-10 xl:-mx-16 2xl:-mx-28">
      <p className="max-w-[30ch] font-serif text-[clamp(1.75rem,3.2vw,2.625rem)] leading-[1.22] font-light italic text-carbon [font-variation-settings:'opsz'_60]">
        {texto}
      </p>
    </Revelar>
  );
}
