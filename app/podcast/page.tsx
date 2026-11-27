import type { Metadata } from "next";
import { EstudioPodcast } from "@/components/podcast/EstudioPodcast";
import { podcast } from "@/content/medios";

export const metadata: Metadata = {
  title: "Podcast",
  description: `${podcast.titulo}, con ${podcast.conductores.join(", ")}.`,
};

export default function PodcastPage() {
  return <EstudioPodcast variante="pagina" />;
}
