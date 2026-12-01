import { infiltrado } from "@/content/desde-adentro";
import { idDeYouTube } from "@/content/medios";
import { ReproductorYouTube } from "@/components/media/ReproductorYouTube";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { Difuminado } from "@/components/motion/Difuminado";
import { Revelar } from "@/components/motion/Revelar";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { Filete } from "@/components/motion/Filete";
import { RutaDelPrecio } from "./RutaDelPrecio";

const n2 = (n: number) => String(n).padStart(2, "0");

/**
 * «El infiltrado»: el episodio en video (sin reproducción automática), su texto de
 * presentación literal, los momentos del resumen y la infografía del recorrido del precio.
 */
export function ElInfiltrado() {
  const tieneVideo = !!idDeYouTube(infiltrado.youtubeUrl);
  return (
    <section id="el-infiltrado" aria-labelledby="t-infiltrado" className="scroll-mt-16">
      {/* Video + presentación */}
      <div className="bg-noche text-blanco">
        <div className="gutter mx-auto flex max-w-[96rem] flex-col gap-[clamp(2.5rem,5vw,4rem)] py-[clamp(4rem,8vw,6.5rem)]">
          <header className="flex flex-col gap-5">
            <Difuminado as="p" className="etiqueta flex items-center gap-3 text-rojo">
              <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
              Nuevo episodio · Video
            </Difuminado>
            <h2 id="t-infiltrado" className="titular text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.88]">
              <TituloAnimado lineas={[{ texto: "El" }, { texto: "infiltrado", className: "text-rojo" }]} efecto="linea" />
            </h2>
          </header>

          <div className="grid items-start gap-x-[clamp(2rem,4vw,4rem)] gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <Revelar efecto="revelado" className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <ReproductorYouTube
                url={infiltrado.youtubeUrl}
                titulo={`Video: ${infiltrado.titulo} · Desde dentro del trabajo del delivery`}
                nombre="«El infiltrado»"
                archivo="content/desde-adentro.ts → infiltrado.youtubeUrl"
              />
            </Revelar>

            <div className="flex flex-col gap-8">
              <Difuminado retardo={0.1}>
                <p className="border-l-4 border-rojo pl-5 font-serif text-[clamp(1.1875rem,1.45vw,1.375rem)] leading-[1.6] text-blanco/95">
                  {infiltrado.presentacion}
                </p>
              </Difuminado>

              <div className="flex flex-col gap-4">
                <Difuminado as="p" retardo={0.15} className="etiqueta text-gris">
                  Lo que muestra el video
                </Difuminado>
                <ol className="flex flex-col">
                  {infiltrado.momentos.map((m, i) => (
                    <Difuminado
                      as="li"
                      key={m.titulo}
                      retardo={0.2 + i * 0.07}
                      className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 border-t border-gris/15 py-3.5"
                    >
                      <span className="font-mono text-[0.8125rem] text-rojo">{n2(i + 1)}</span>
                      <span className="flex flex-col gap-1">
                        <span className="font-display text-[1.25rem] leading-tight font-bold uppercase">{m.titulo}</span>
                        <span className="text-[1rem] leading-relaxed text-blanco/80">{m.texto}</span>
                      </span>
                    </Difuminado>
                  ))}
                </ol>
              </div>

              {tieneVideo && (
                <Difuminado retardo={0.3}>
                  <BotonEnlace href={infiltrado.youtubeUrl} externo variante="contorno">
                    Abrir en YouTube
                  </BotonEnlace>
                </Difuminado>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Infografía: el recorrido del precio */}
      <div className="bg-blanco text-carbon">
        <div className="gutter mx-auto flex max-w-[96rem] flex-col gap-[clamp(2.5rem,5vw,3.5rem)] py-[clamp(4rem,8vw,6.5rem)]">
          <header className="relative grid gap-5 pt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <Filete className="absolute inset-x-0 top-0 h-0.5 bg-carbon" />
            <div className="flex flex-col gap-4">
              <Difuminado as="p" className="etiqueta flex items-center gap-3 text-rojo-oscuro">
                <span aria-hidden="true" className="inline-block size-3 bg-rojo-oscuro" />
                El caso del episodio · Una botella de vino
              </Difuminado>
              <h3 className="titular text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.92]">
                <TituloAnimado lineas={[{ texto: "La ruta" }, { texto: "del precio", className: "text-rojo-oscuro" }]} efecto="linea" />
              </h3>
            </div>
            <Difuminado as="p" retardo={0.15} className="max-w-[48ch] text-[1.0625rem] leading-relaxed text-carbon/85">
              Desglose de las cifras que muestra el video. Señala o toca cada etapa para ver qué parte del pago le corresponde.
            </Difuminado>
          </header>

          <RutaDelPrecio />
        </div>
      </div>
    </section>
  );
}
