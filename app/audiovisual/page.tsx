import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { BloqueYouTube } from "@/components/media/BloqueYouTube";
import { reportajeAudiovisual } from "@/content/medios";

export const metadata: Metadata = {
  title: "Reportaje audiovisual",
  description: "Reportaje audiovisual de la investigación «El peso de la mochila».",
};

export default function AudiovisualPage() {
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
