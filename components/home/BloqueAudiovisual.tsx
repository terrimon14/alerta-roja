import Image from "next/image";
import { EncabezadoSeccion } from "@/components/ui/EncabezadoSeccion";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { Revelar } from "@/components/motion/Revelar";
import { Profundidad } from "@/components/motion/Profundidad";
import { fotos } from "@/content/fotos";
import { reportajeAudiovisual, idDeYouTube } from "@/content/medios";

/**
 * Bloque «Reportaje audiovisual» de la portada (sin cambios respecto a su versión publicada).
 * Desactivado temporalmente: solo se muestra si AUDIOVISUAL_PUBLICADO es true (content/medios.ts).
 */
export function BloqueAudiovisual() {
  const audiovisualListo = !!idDeYouTube(reportajeAudiovisual.youtubeUrl);
  return (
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
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,var(--color-noche)_0%,rgb(0_3_7/0.35)_60%,rgb(0_3_7/0.6)_100%)]"
      />
      <div className="gutter mx-auto flex min-h-[min(88svh,52rem)] max-w-[96rem] flex-col justify-end gap-8 py-[clamp(4rem,9vw,7rem)]">
        <EncabezadoSeccion
          etiqueta="Reportaje audiovisual"
          id="t-audiovisual"
          animado={{ lineas: "En video", efecto: "barrido" }}
        />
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
  );
}
