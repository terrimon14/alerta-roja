import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { BloqueYouTube } from "@/components/media/BloqueYouTube";
import { reportajeAudiovisual, AUDIOVISUAL_PUBLICADO } from "@/content/medios";

export const metadata: Metadata = {
  title: "Reportaje audiovisual",
  description: "Reportaje audiovisual de la investigación «El peso de la mochila».",
  ...(AUDIOVISUAL_PUBLICADO ? {} : { robots: { index: false, follow: false } }),
};

export default function AudiovisualPage() {
  // Apartado desactivado temporalmente: no se muestra al público (ver content/medios.ts).
  if (!AUDIOVISUAL_PUBLICADO) notFound();
  return (
    <>
      <CabeceraPagina etiqueta="Reportaje audiovisual" animado={{ lineas: "En video", efecto: "barrido" }} foto="nocturna" />
      <section aria-label="Video del reportaje" className="bg-noche">
        <div className="gutter mx-auto max-w-[80rem] py-[clamp(4rem,9vw,7rem)]">
          <BloqueYouTube medio={reportajeAudiovisual} nombre="el reportaje audiovisual" variable="reportajeAudiovisual" />
        </div>
      </section>
    </>
  );
}
