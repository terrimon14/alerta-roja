import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { IndiceSecciones } from "@/components/reportaje/IndiceSecciones";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { FotoEditorial } from "@/components/ui/FotoEditorial";
import { Revelar } from "@/components/motion/Revelar";
import { Profundidad } from "@/components/motion/Profundidad";
import { PresentacionEntrevista } from "@/components/entrevista/PresentacionEntrevista";
import { EstudioPodcast } from "@/components/podcast/EstudioPodcast";
import { GrupoEquipo } from "@/components/equipo/GrupoEquipo";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { introduccion, TITULO_REPORTAJE } from "@/content/reportaje";
import { minutosDeLectura, seccionesLectura } from "@/content/estructura";
import { fotos } from "@/content/fotos";
import { reportajeAudiovisual, idDeYouTube } from "@/content/medios";

export default function Inicio() {
  const audiovisualListo = !!idDeYouTube(reportajeAudiovisual.youtubeUrl);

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
            aspecto="4 / 5"
            sizes="(min-width: 1024px) 40vw, 100vw"
            tono="papel"
            className="lg:mt-24"
          />
        </div>
      </section>

      {/* B · Reportaje escrito */}
      <section id="reportaje" aria-labelledby="t-reportaje" className="bg-noche">
        <div className="gutter mx-auto grid max-w-[96rem] gap-12 py-[clamp(5rem,11vw,9rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:self-start">
            <EncabezadoSeccion etiqueta="Reportaje escrito" id="t-reportaje" animado={{ lineas: TITULO_REPORTAJE, efecto: "maquina" }} />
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

      {/* C · Reportaje audiovisual */}
      <section id="audiovisual" aria-labelledby="t-audiovisual" className="relative isolate overflow-hidden bg-noche">
        <Profundidad className="-z-20">
          <Image
            src={fotos.nocturna.src}
            alt={fotos.nocturna.alt}
            fill
            sizes="100vw"
            className="object-cover brightness-[0.55]"
            style={{ objectPosition: fotos.nocturna.foco }}
          />
        </Profundidad>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,var(--color-noche)_0%,rgb(0_3_7/0.35)_60%,rgb(0_3_7/0.6)_100%)]" />
        <div className="gutter mx-auto flex min-h-[min(88svh,52rem)] max-w-[96rem] flex-col justify-end gap-8 py-[clamp(4rem,9vw,7rem)]">
          <EncabezadoSeccion etiqueta="Reportaje audiovisual" id="t-audiovisual" animado={{ lineas: "En video", efecto: "barrido" }} />
          <Revelar efecto="emerger" className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[52ch] text-[1.1875rem] leading-relaxed text-blanco/90">
              {reportajeAudiovisual.descripcion ?? (
                <>
                  <span className="font-mono text-[0.875rem] uppercase tracking-[0.1em] text-rojo">Video pendiente.</span>{" "}
                  El reportaje audiovisual se publicará en esta sección cuando el equipo entregue el enlace.
                </>
              )}
            </p>
            <BotonEnlace href="/audiovisual" variante={audiovisualListo ? "rojo" : "contorno"}>
              {audiovisualListo ? "Ver el reportaje audiovisual" : "Ir a la sección"}
            </BotonEnlace>
          </Revelar>
        </div>
      </section>

      {/* D · Entrevista */}
      <section id="entrevista" aria-labelledby="t-entrevista">
        <PresentacionEntrevista variante="portada" idTitulo="t-entrevista" />
      </section>

      {/* E · Podcast */}
      <section id="podcast" aria-labelledby="t-podcast">
        <EstudioPodcast variante="portada" idTitulo="t-podcast" />
      </section>

      {/* F · Equipo (última sección) */}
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
