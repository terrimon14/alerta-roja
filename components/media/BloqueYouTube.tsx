import { idDeYouTube, type MedioYouTube } from "@/content/medios";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { ReproductorYouTube } from "./ReproductorYouTube";
import { Revelar } from "@/components/motion/Revelar";
import { Difuminado } from "@/components/motion/Difuminado";

type Props = {
  medio: MedioYouTube;
  /** nombre del contenido para los textos pendientes: «el reportaje audiovisual» */
  nombre: string;
  /** nombre de la variable en content/medios.ts */
  variable: string;
};

/**
 * Reproductor + título + descripción + enlace (usado en Reportaje audiovisual).
 * El reproductor se revela con un recorte y los textos aparecen con desenfoque escalonado.
 */
export function BloqueYouTube({ medio, nombre, variable }: Props) {
  const id = idDeYouTube(medio.youtubeUrl);

  return (
    <div className="flex flex-col gap-8">
      <Revelar efecto="revelado">
        <ReproductorYouTube
          url={medio.youtubeUrl}
          titulo={medio.titulo ?? `Reproductor de YouTube: ${nombre}`}
          nombre={nombre}
          archivo={`content/medios.ts → ${variable}.youtubeUrl`}
        />
      </Revelar>

      <Difuminado retardo={0.1} className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="flex flex-col gap-3">
          {medio.titulo ? (
            <h2 className="titular text-[clamp(2.25rem,4vw,3.5rem)] text-blanco">{medio.titulo}</h2>
          ) : (
            <p className="font-mono text-[0.875rem] text-gris">
              <span className="text-rojo">Título pendiente</span> · se completa en content/medios.ts → {variable}.titulo
            </p>
          )}
          {medio.descripcion ? (
            <p className="max-w-[60ch] text-[1.1875rem] leading-relaxed text-blanco/90">{medio.descripcion}</p>
          ) : (
            <p className="font-mono text-[0.875rem] text-gris">
              <span className="text-rojo">Descripción pendiente</span> · se completa en content/medios.ts → {variable}.descripcion
            </p>
          )}
        </div>
        {id && medio.youtubeUrl && (
          <BotonEnlace href={medio.youtubeUrl} externo variante="contorno">
            Abrir en YouTube
          </BotonEnlace>
        )}
      </Difuminado>
    </div>
  );
}
