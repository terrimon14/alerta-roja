import { Hero } from "@/components/home/Hero";
import { IndiceSecciones } from "@/components/reportaje/IndiceSecciones";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { FotoEditorial } from "@/components/ui/FotoEditorial";
import { Revelar } from "@/components/motion/Revelar";
import { PresentacionEntrevista } from "@/components/entrevista/PresentacionEntrevista";
import { EstudioPodcast } from "@/components/podcast/EstudioPodcast";
import { GrupoEquipo } from "@/components/equipo/GrupoEquipo";
import { Comparativa, Leyenda, AclaracionGanancia } from "@/components/radiografia/InfografiaCobro";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { introduccion, TITULO_REPORTAJE } from "@/content/reportaje";
import { minutosDeLectura, seccionesLectura } from "@/content/estructura";
import { AUDIOVISUAL_PUBLICADO } from "@/content/medios";
import { BloqueAudiovisual } from "@/components/home/BloqueAudiovisual";

export default function Inicio() {

  return (
    <>
      <Hero />

      {/* A · Información */}
      <section id="informacion" aria-labelledby="t-informacion" className="bg-blanco text-carbon">
        <div className="gutter mx-auto grid max-w-[96rem] gap-12 py-[clamp(5rem,11vw,9rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div className="flex flex-col gap-10">
            <EncabezadoSeccion
              etiqueta="Información"
              id="t-informacion"
              tono="papel"
              animado={{
                efecto: "linea",
                lineas: [{ texto: "Un precio que se comunica," }, { texto: "otro que se paga", className: "text-rojo-oscuro" }],
              }}
            />
            <Revelar efecto="emerger" className="flex flex-col gap-6 text-[1.1875rem] leading-[1.7]">
              <p className="max-w-[62ch]">
                <TextoConGlosario texto={introduccion[0]} />
              </p>
              <p className="max-w-[62ch]">
                <TextoConGlosario texto={introduccion[2]} />
              </p>
            </Revelar>
            <Revelar efecto="emerger">
              <BotonEnlace href="/informacion" variante="contorno-papel">
                Conocer la investigación
              </BotonEnlace>
            </Revelar>
          </div>
          <FotoEditorial
            foto="grupo"
            aspecto="3 / 2"
            aspectoLg="4 / 5"
            sizes="(min-width: 1024px) 40vw, 100vw"
            tono="papel"
            className="lg:mt-24"
          />
        </div>
      </section>

      {/* 01 · La verdad oculta de un delivery (reportaje escrito) */}
      <section id="reportaje" aria-labelledby="t-reportaje" className="bg-noche">
        <div className="gutter mx-auto grid max-w-[96rem] gap-12 py-[clamp(5rem,11vw,9rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:self-start">
            <EncabezadoSeccion etiqueta="01 · La verdad oculta de un delivery" id="t-reportaje" animado={{ lineas: TITULO_REPORTAJE, efecto: "maquina" }} />
            <Revelar efecto="emerger" className="flex flex-col gap-8">
              <p className="font-mono text-[0.875rem] leading-relaxed tracking-[0.06em] text-gris uppercase">
                Introducción · {seccionesLectura.length} secciones · Conclusión
                <span aria-hidden="true" className="mx-2 text-rojo">
                  /
                </span>
                {minutosDeLectura()} min de lectura
              </p>
              <div>
                <BotonEnlace href="/reportaje">Leer el reportaje</BotonEnlace>
              </div>
            </Revelar>
          </div>
          <IndiceSecciones />
        </div>
      </section>

      {/* 02 · Desde adentro (testimonio del infiltrado) */}
      <section id="desde-adentro" aria-labelledby="t-desde-adentro" className="relative isolate overflow-hidden bg-carbon">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_90%_100%,rgb(111_35_34/0.4),transparent_70%)]"
        />
        <div className="gutter mx-auto grid max-w-[96rem] gap-10 py-[clamp(5rem,10vw,8rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <EncabezadoSeccion
            etiqueta="02 · Desde adentro · Testimonio del infiltrado"
            id="t-desde-adentro"
            animado={{ lineas: "Desde adentro", efecto: "juntar" }}
          />
          <Revelar efecto="emerger" className="flex flex-col gap-6">
            <p className="max-w-[46ch] text-[1.1875rem] leading-relaxed text-blanco/90">
              <TextoConGlosario texto={introduccion[1].split(". ")[0] + "."} />
            </p>
            <p className="font-mono text-[0.8125rem] leading-relaxed text-gris">
              El infiltrado acompaña una entrega para ver cómo se gestionan los cobros adicionales, y lo que el reportaje
              registró en sus seguimientos.
            </p>
            <div>
              <BotonEnlace href="/desde-adentro" variante="contorno">
                Ir al apartado
              </BotonEnlace>
            </div>
          </Revelar>
        </div>
      </section>

      {/* 03 · La voz de quienes piden (podcast) */}
      <section id="podcast" aria-labelledby="t-podcast">
        <EstudioPodcast variante="portada" idTitulo="t-podcast" />
      </section>

      {/* 04 · Detrás del casco (entrevista) */}
      <section id="entrevista" aria-labelledby="t-entrevista">
        <PresentacionEntrevista variante="portada" idTitulo="t-entrevista" />
      </section>

      {/* 05 · Radiografía del cobro (diagrama) */}
      <section id="radiografia" aria-labelledby="t-radiografia" className="bg-blanco text-carbon">
        <div className="gutter mx-auto flex max-w-[96rem] flex-col gap-10 py-[clamp(5rem,11vw,9rem)]">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <EncabezadoSeccion
              etiqueta="05 · Radiografía del cobro · Diagrama"
              id="t-radiografia"
              tono="papel"
              animado={{ lineas: [{ texto: "Radiografía" }, { texto: "del cobro", className: "text-rojo-oscuro" }], efecto: "deslizar" }}
            />
            <Revelar efecto="emerger">
              <BotonEnlace href="/radiografia-del-cobro" variante="contorno-papel">
                Ver el diagrama completo
              </BotonEnlace>
            </Revelar>
          </div>
          <Revelar efecto="emerger" className="flex flex-col gap-4">
            <Leyenda />
            <Comparativa enlace="/radiografia-del-cobro" />
            <AclaracionGanancia />
          </Revelar>
        </div>
      </section>

      {/* Complementaria · Reportaje audiovisual (desactivado temporalmente: content/medios.ts) */}
      {AUDIOVISUAL_PUBLICADO && <BloqueAudiovisual />}

      {/* Complementaria · Equipo (última sección) */}
      <section id="equipo" aria-labelledby="t-equipo" className="relative isolate bg-noche">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(60%_80%_at_20%_0%,rgb(111_35_34/0.3),transparent_70%)]"
        />
        <div className="gutter mx-auto max-w-[96rem] py-[clamp(5rem,11vw,9rem)]">
          <div className="mb-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <EncabezadoSeccion etiqueta="Equipo de investigación" id="t-equipo" animado={{ lineas: [{ texto: "Quiénes" }, { texto: "investigaron" }], efecto: "juntar" }} />
            <Revelar efecto="emerger">
              <BotonEnlace href="/equipo" variante="contorno">
                Conocer al equipo
              </BotonEnlace>
            </Revelar>
          </div>
          <GrupoEquipo />
        </div>
      </section>
    </>
  );
}
