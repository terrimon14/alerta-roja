import { idDeYouTube } from "@/content/medios";
import { Pendiente } from "@/components/ui/Pendiente";

type Props = {
  url: string | null;
  /** título accesible del iframe */
  titulo: string;
  /** texto para el espacio pendiente si no hay URL válida */
  nombre: string;
  archivo: string;
  className?: string;
};

/**
 * Reproductor de YouTube adaptable (16:9 en cualquier ancho).
 * Usa youtube-nocookie, carga diferida y nunca se reproduce solo.
 */
export function ReproductorYouTube({ url, titulo, nombre, archivo, className = "" }: Props) {
  const id = idDeYouTube(url);
  if (!id) {
    return (
      <Pendiente titulo={`Falta el enlace de YouTube de ${nombre}`} archivo={archivo} aspecto="16 / 9" className={className}>
        <p>Cuando el equipo agregue la URL, aquí aparecerá el reproductor integrado.</p>
      </Pendiente>
    );
  }
  return (
    <div className={`relative w-full overflow-hidden bg-noche ${className}`} style={{ aspectRatio: "16 / 9" }}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={titulo}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}
