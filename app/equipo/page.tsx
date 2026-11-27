import type { Metadata } from "next";
import { GrupoEquipo } from "@/components/equipo/GrupoEquipo";
import { equipo } from "@/content/equipo";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { Difuminado } from "@/components/motion/Difuminado";

export const metadata: Metadata = {
  title: "Equipo de investigación",
  description: "Integrantes del equipo periodístico de Alerta Roja que realizó «El peso de la mochila».",
};

export default function EquipoPage() {
  return (
    <section aria-labelledby="t-equipo" className="relative isolate bg-noche">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(60%_80%_at_20%_0%,rgb(111_35_34/0.35),transparent_70%)]"
      />
      <div className="gutter mx-auto max-w-[96rem] py-[clamp(4rem,9vw,8rem)]">
        <header className="mb-[clamp(3rem,7vw,6rem)] grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="flex flex-col gap-6">
            <Difuminado as="p" alCargar className="etiqueta flex items-center gap-3 text-rojo">
              <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
              Equipo de investigación
            </Difuminado>
            <h1 id="t-equipo" className="titular text-[clamp(3.75rem,11vw,10rem)] text-blanco">
              {/* Animación especial: las letras caen y rebotan, una línea tras otra */}
              <TituloAnimado lineas={[{ texto: "Quiénes" }, { texto: "investigaron" }]} efecto="caida" alCargar retardo={0.15} escalon={0.45} />
            </h1>
          </div>
          <Difuminado as="p" alCargar retardo={1.2} className="font-mono text-[0.875rem] tracking-[0.12em] text-gris uppercase">
            Alerta Roja · {equipo.length} integrantes
          </Difuminado>
        </header>
        <GrupoEquipo nivelNombre="h2" />
      </div>
    </section>
  );
}
