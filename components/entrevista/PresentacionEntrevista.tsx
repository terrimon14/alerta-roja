import { entrevista } from "@/content/medios";
import { ReproductorYouTube } from "@/components/media/ReproductorYouTube";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { Revelar } from "@/components/motion/Revelar";
import { LetrasQueSeJuntan } from "@/components/motion/LetrasQueSeJuntan";
import { Difuminado } from "@/components/motion/Difuminado";

type Props = {
  /** "pagina": titular h1 y descripción completa; "portada": titular h2 dentro de la portada */
  variante?: "pagina" | "portada";
  idTitulo?: string;
};

/**
 * Entrevista con tratamiento documental: el título es protagonista, el nombre del
 * entrevistado va en una placa con el cuadrado rojo y el video se presenta como
 * una proyección en banda negra (formato cine), con su rótulo.
 *
 * En la página /entrevista el título se arma con letras que se juntan y el subtítulo
 * y la descripción aparecen con desenfoque; en la portada se mantiene la versión sobria.
 */
export function PresentacionEntrevista({ variante = "pagina", idTitulo = "t-entrevista" }: Props) {
  const H = variante === "pagina" ? "h1" : "h2";
  const pagina = variante === "pagina";
  return (
    // overflow-x-clip: las letras del título parten fuera de su sitio sin crear scroll horizontal
    <div className={`flex flex-col bg-carbon ${pagina ? "overflow-x-clip" : ""}`}>
      <div className="gutter mx-auto grid w-full max-w-[96rem] gap-12 pt-[clamp(4rem,9vw,8rem)] pb-[clamp(3rem,6vw,5rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-20">
        {pagina ? (
          <div className="flex flex-col gap-6">
            <Difuminado as="p" alCargar className="etiqueta flex items-center gap-3 text-rojo">
              <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
              Entrevista
            </Difuminado>
            <H id={idTitulo} className="flex flex-col gap-5">
              <LetrasQueSeJuntan
                texto={entrevista.titulo}
                alCargar
                retardo={0.15}
                className="titular block text-[clamp(4.5rem,14vw,12rem)] text-blanco"
              />
              <Difuminado
                as="span"
                alCargar
                retardo={0.85}
                className="block max-w-[24ch] border-l-4 border-rojo pl-5 font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15] font-light italic text-blanco/90 [font-variation-settings:'opsz'_60]"
              >
                {entrevista.subtitulo}
              </Difuminado>
            </H>
          </div>
        ) : (
          <Revelar className="flex flex-col gap-6">
            <p className="etiqueta flex items-center gap-3 text-rojo">
              <span aria-hidden="true" className="inline-block size-3 bg-rojo" />
              Entrevista
            </p>
            <H id={idTitulo} className="flex flex-col gap-5">
              <span className="titular text-[clamp(3.75rem,10vw,9rem)] text-blanco">{entrevista.titulo}</span>
              <span className="max-w-[24ch] border-l-4 border-rojo pl-5 font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15] font-light italic text-blanco/90 [font-variation-settings:'opsz'_60]">
                {entrevista.subtitulo}
              </span>
            </H>
          </Revelar>
        )}

        {pagina ? (
          <div className="flex flex-col gap-8">
            <Difuminado alCargar retardo={1}>
              <PlacaEntrevistado />
            </Difuminado>
            <div className="flex flex-col gap-5 text-[clamp(1.125rem,1.3vw,1.25rem)] leading-[1.7] text-blanco/90">
              {entrevista.descripcion.map((p, i) => (
                <Difuminado as="p" alCargar retardo={1.12 + i * 0.12} key={p.slice(0, 24)} className="max-w-[56ch]">
                  {p}
                </Difuminado>
              ))}
            </div>
          </div>
        ) : (
          <Revelar retardo={0.1} className="flex flex-col gap-8">
            <PlacaEntrevistado />
            <div className="flex flex-col gap-5 text-[clamp(1.125rem,1.3vw,1.25rem)] leading-[1.7] text-blanco/90">
              {entrevista.descripcion.slice(0, 1).map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[56ch]">
                  {p}
                </p>
              ))}
            </div>
          </Revelar>
        )}
      </div>

      {/* Proyección: banda negra a todo el ancho, el video al centro */}
      <Revelar efecto="cortina" className="bg-noche">
        <div className="gutter mx-auto max-w-[80rem] py-6 md:py-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.8125rem] uppercase tracking-[0.12em] text-gris">
            <span>
              <span className="text-rojo">●</span> Entrevista · {entrevista.entrevistado}
            </span>
            <span className="hidden sm:inline">Cochabamba</span>
          </div>
          <ReproductorYouTube
            url={entrevista.youtubeUrl}
            titulo={`${entrevista.titulo}: ${entrevista.subtitulo}. Entrevista a ${entrevista.entrevistado}`}
            nombre="la entrevista"
            archivo="content/medios.ts → entrevista.youtubeUrl"
          />
        </div>
      </Revelar>

      <div className="gutter mx-auto flex w-full max-w-[80rem] flex-wrap gap-4 py-10">
        {variante === "portada" && <BotonEnlace href="/entrevista">Ver la entrevista</BotonEnlace>}
        <BotonEnlace href={entrevista.youtubeUrl} externo variante="contorno">
          Abrir en YouTube
        </BotonEnlace>
      </div>
    </div>
  );
}

/** Placa del entrevistado: barra roja y nombre. */
function PlacaEntrevistado() {
  return (
    <div className="flex items-stretch gap-5 border-y border-gris/25 py-5">
      <span aria-hidden="true" className="w-3 shrink-0 bg-rojo" />
      <div className="flex flex-col gap-1">
        <span className="etiqueta text-gris">Entrevistado</span>
        <span className="titular text-[clamp(2.5rem,4.5vw,3.75rem)] text-blanco">{entrevista.entrevistado}</span>
      </div>
    </div>
  );
}
