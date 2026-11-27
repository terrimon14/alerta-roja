import { podcast } from "@/content/medios";
import { ReproductorYouTube } from "@/components/media/ReproductorYouTube";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { Revelar } from "@/components/motion/Revelar";
import { Difuminado } from "@/components/motion/Difuminado";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { OndaAnimada } from "./OndaAnimada";

type Props = {
  variante?: "pagina" | "portada";
  idTitulo?: string;
};

// Onda de audio decorativa (fija, determinista): alturas entre 18 % y 100 %.
const ONDA = Array.from({ length: 64 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.55) * 0.6 + Math.sin(i * 1.7) * 0.3 + Math.sin(i * 0.13) * 0.25);
  return Math.round(18 + Math.min(v, 1) * 82);
});

/** Párrafo con un fragmento literal resaltado (subrayado rojo grueso), sin alterar el texto. */
function ConDestacado({ texto, destacado }: { texto: string; destacado: string }) {
  const i = texto.indexOf(destacado);
  if (i === -1) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <strong className="font-semibold text-blanco [box-decoration-break:clone] [text-decoration-color:var(--color-rojo)] [text-decoration-thickness:0.12em] [text-underline-offset:0.18em] underline">
        {destacado}
      </strong>
      {texto.slice(i + destacado.length)}
    </>
  );
}

/**
 * Podcast con identidad de estudio: sala en rojo oscuro, el reproductor como
 * monitor sobre una consola carbón, onda de audio y los conductores como
 * canales de mezcla. Mismos colores de Alerta Roja, otro ambiente.
 *
 * Movimiento: el título crece desde la base como niveles de audio (ecualizador),
 * la onda se levanta en ola, el monitor se revela con un recorte y, debajo del
 * video, el episodio y su descripción aparecen con desenfoque escalonado.
 */
export function EstudioPodcast({ variante = "pagina", idTitulo = "t-podcast" }: Props) {
  const H = variante === "pagina" ? "h1" : "h2";
  const pagina = variante === "pagina";
  const ep = podcast.episodio;
  return (
    <div className="relative isolate overflow-hidden bg-rojo-oscuro">
      {/* Luz de estudio: foco cálido desde arriba */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_0%,rgb(234_234_226/0.10),transparent_65%),linear-gradient(180deg,transparent_55%,rgb(0_3_7/0.45)_100%)]"
      />
      <div className="gutter mx-auto flex max-w-[96rem] flex-col gap-12 py-[clamp(4rem,9vw,8rem)]">
        <div className="flex flex-col gap-6">
          <Difuminado as="p" alCargar={pagina} className="etiqueta flex items-center gap-3 text-blanco">
            <span aria-hidden="true" className="relative flex size-3 items-center justify-center rounded-full bg-blanco">
              <span className="size-1.5 rounded-full bg-rojo-oscuro" />
            </span>
            Podcast · En estudio
          </Difuminado>
          <H id={idTitulo} className="titular text-[clamp(3.75rem,11vw,10rem)] text-blanco">
            <TituloAnimado
              lineas={[{ texto: "El peso" }, { texto: "de la mochila" }]}
              efecto="ecualizador"
              alCargar={pagina}
              retardo={0.15}
              escalon={0.25}
            />
            <Difuminado
              as="span"
              alCargar={pagina}
              retardo={0.9}
              className="mt-3 block font-mono text-[clamp(1rem,1.6vw,1.375rem)] font-medium tracking-[0.45em] text-gris normal-case"
            >
              PODCAST
            </Difuminado>
          </H>
          <OndaAnimada alturas={ONDA} />
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-14">
          <div className="flex min-w-0 flex-col gap-10">
            {/* Monitor */}
            <Revelar efecto="revelado" className="border border-noche/60 bg-carbon p-3 shadow-[0_30px_80px_-20px_rgb(0_3_7/0.8)] md:p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[0.8125rem] uppercase tracking-[0.12em] text-gris">
                <span>Episodio</span>
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-gris/50" />
                  <span className="size-2 rounded-full bg-gris/50" />
                  <span className="size-2 rounded-full bg-rojo" />
                </span>
              </div>
              <ReproductorYouTube
                url={podcast.youtubeUrl}
                titulo={`${podcast.titulo}: ${ep.titulo}`}
                nombre="el podcast"
                archivo="content/medios.ts → podcast.youtubeUrl"
              />
            </Revelar>

            {/* El episodio, debajo del reproductor (texto literal del equipo) */}
            <article aria-labelledby={`${idTitulo}-episodio`} className="flex flex-col gap-6 border-l-4 border-rojo pl-5 md:pl-8">
              <Difuminado as="p" className="etiqueta text-gris">
                En este episodio
              </Difuminado>
              <h3 id={`${idTitulo}-episodio`} className="titular text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[0.92] text-blanco">
                <TituloAnimado lineas={ep.titulo} efecto="linea" retardo={0.1} />
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-5 font-serif text-[clamp(1.125rem,1.25vw,1.3125rem)] leading-[1.7] text-blanco/90">
                {ep.descripcion.map((p, i) => (
                  <Difuminado as="p" key={i} retardo={0.15 + i * 0.12}>
                    <ConDestacado texto={p} destacado={ep.destacado} />
                  </Difuminado>
                ))}
              </div>
            </article>
          </div>

          {/* Consola: los conductores como canales */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
            <Difuminado>
              <h3 className="etiqueta text-gris">Conductores</h3>
            </Difuminado>
            <ul className="grid grid-cols-1 gap-px bg-noche/60 sm:grid-cols-3 lg:grid-cols-1">
              {podcast.conductores.map((nombre, i) => (
                <Difuminado
                  as="li"
                  key={nombre}
                  retardo={0.1 + i * 0.12}
                  className="group flex items-center gap-5 bg-carbon p-4 sm:flex-col sm:items-start sm:gap-4 lg:flex-row lg:items-center lg:gap-5 lg:p-5"
                >
                  <div className="order-2 ml-auto flex items-end gap-[3px] sm:order-none sm:ml-0 lg:order-2 lg:ml-auto" aria-hidden="true">
                    {[0.55, 0.85, 0.7, 1, 0.6].map((m, j) => (
                      <span
                        key={j}
                        className="w-1.5 origin-bottom rounded-full bg-gris/60 transition-[transform,background-color] duration-300 ease-[var(--ease-out)] group-hover:bg-blanco motion-safe:group-hover:scale-y-110"
                        style={{ height: `${Math.round(m * (24 + ((i * 7 + j * 5) % 12)))}px` }}
                      />
                    ))}
                  </div>
                  <div className="flex min-w-0 flex-col gap-1 break-words lg:order-1">
                    <span className="font-mono text-[0.8125rem] text-gris">CH {String(i + 1).padStart(2, "0")}</span>
                    <span className="titular text-[clamp(1.5rem,2.4vw,2.25rem)] text-blanco transition-transform duration-300 ease-[var(--ease-out)] motion-safe:group-hover:translate-x-1">
                      <TituloAnimado lineas={nombre} efecto="linea" retardo={0.25 + i * 0.12} />
                    </span>
                  </div>
                </Difuminado>
              ))}
            </ul>
            {podcast.descripcion && <p className="text-[1.125rem] leading-relaxed text-blanco/90">{podcast.descripcion}</p>}
            <Difuminado retardo={0.2} className="flex flex-wrap gap-4">
              {variante === "portada" && (
                <BotonEnlace href="/podcast" variante="contorno">
                  Ir al podcast
                </BotonEnlace>
              )}
              <BotonEnlace href={podcast.youtubeUrl} externo variante="contorno">
                Abrir en YouTube
              </BotonEnlace>
            </Difuminado>
          </div>
        </div>
      </div>
    </div>
  );
}
