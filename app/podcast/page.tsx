import type { Metadata } from "next";
import { BandaApartado, SiguienteApartado } from "@/components/apartados/NavegacionApartados";
import { EstudioPodcast } from "@/components/podcast/EstudioPodcast";
import { podcast } from "@/content/medios";

export const metadata: Metadata = {
  title: "Podcast",
  description: `${podcast.titulo}, con ${podcast.conductores.join(", ")}.`,
};

export default function PodcastPage() {
  return (
    <>
      <BandaApartado href="/podcast" />
      <EstudioPodcast variante="pagina" />
      <SiguienteApartado href="/podcast" />
    </>
  );
}
