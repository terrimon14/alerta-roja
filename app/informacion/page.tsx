import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { FotoEditorial } from "@/components/ui/FotoEditorial";
import { Revelar } from "@/components/motion/Revelar";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { CifrasContexto } from "@/components/reportaje/CifrasContexto";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { Difuminado } from "@/components/motion/Difuminado";
import { Filete } from "@/components/motion/Filete";
import { introduccion, conclusion } from "@/content/reportaje";

export const metadata: Metadata = {
  title: "Información",
  description: "De qué trata la investigación «El peso de la mochila», qué problema aborda y por qué importa.",
};

export default function InformacionPage() {
  // Cada bloque usa el texto original del informe, sin reescribirlo.
  const bloques = [
    { etiqueta: "De qué trata", texto: introduccion[0] },
    { etiqueta: "Cómo se investigó", texto: introduccion[1] },
    { etiqueta: "Qué busca mostrar", texto: introduccion[2] },
    { etiqueta: "Por qué importa", texto: conclusion[conclusion.length - 1] },
  ];

  return (
    <>
      <CabeceraPagina
        etiqueta="Información"
        animado={{
          efecto: "linea",
          lineas: [{ texto: "Un precio que se comunica," }, { texto: "otro que se paga", className: "text-rojo" }],
        }}
        foto="grupo"
      />

      <div className="bg-blanco text-carbon">
        <div className="gutter mx-auto max-w-[96rem] py-[clamp(4rem,9vw,7rem)]">
          <ol className="flex flex-col">
            {bloques.map((b, i) => (
              <li key={b.etiqueta} className="relative grid gap-6 py-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                <Filete className="absolute inset-x-0 top-0 bg-carbon/25" />
                <div className="flex items-baseline gap-4">
                  <Difuminado as="span" className="font-mono text-base text-rojo-oscuro">
                    {String(i + 1).padStart(2, "0")}
                  </Difuminado>
                  <h2 className="titular text-[clamp(2.25rem,4vw,3.5rem)]">
                    <TituloAnimado lineas={b.etiqueta} efecto="linea" retardo={0.1} />
                  </h2>
                </div>
                <Revelar efecto="emerger" retardo={0.15}>
                  <p className="prosa max-w-[64ch]">
                    <TextoConGlosario texto={b.texto} />
                  </p>
                </Revelar>
              </li>
            ))}
          </ol>

          <div className="mx-auto max-w-[64rem]">
            <CifrasContexto />
          </div>

          <div className="grid items-end gap-10 border-t border-carbon/20 pt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <FotoEditorial foto="esperando" aspecto="16 / 9" sizes="(min-width: 1024px) 55vw, 100vw" tono="papel" />
            <Revelar efecto="emerger" className="flex flex-col gap-6">
              <p className="titular text-[clamp(2.25rem,4vw,3.5rem)]">El reportaje escrito completo</p>
              <div>
                <BotonEnlace href="/reportaje" variante="contorno-papel">
                  Leer el reportaje escrito
                </BotonEnlace>
              </div>
            </Revelar>
          </div>
        </div>
      </div>
    </>
  );
}
