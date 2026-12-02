/**
 * ════════════════════════════════════════════════════════════════
 *  AQUÍ VAN LOS ENLACES DE YOUTUBE Y LOS TEXTOS DE CADA MEDIO
 * ════════════════════════════════════════════════════════════════
 * Pega la URL completa en `youtubeUrl` (sirven watch?v=…, youtu.be/… y shorts/…).
 * Mientras sea `null`, la página muestra un espacio «pendiente».
 * Los textos en `null` también se muestran como pendientes: no escribas
 * títulos ni descripciones que el equipo no haya definido.
 */

export type MedioYouTube = {
  youtubeUrl: string | null;
  titulo: string | null;
  descripcion: string | null;
};

/** Entrevista (datos entregados por el equipo). */
export const entrevista = {
  youtubeUrl: "https://www.youtube.com/watch?v=yrFFTk5s1X0",
  titulo: "Detrás del casco",
  subtitulo: "Historias que van en camino",
  entrevistado: "José Serpa",
  descripcion: [
    "¿Qué hay detrás de cada pedido que llega a nuestras puertas? En esta entrevista conversamos con un repartidor para conocer de cerca su experiencia, su día a día y las realidades que enfrenta trabajando sobre dos ruedas en Cochabamba.",
    "Una conversación para escuchar al trabajador detrás del casco y conocer una parte de esta labor que muchas veces pasa desapercibida.",
  ],
};

/** Podcast (datos entregados por el equipo). */
export const podcast = {
  youtubeUrl: "https://www.youtube.com/watch?v=NQ3sbEx23Sw",
  titulo: "El peso de la mochila · Testimonio del Cliente",
  conductores: ["Isis Camacho", "Adrián Betancourt", "Lino Lafuente"],
  /** Descripción general del podcast: el equipo aún no la entregó. */
  descripcion: null as string | null,
  /** Episodio publicado (texto entregado por el equipo, sin cambios). */
  episodio: {
    titulo: "La experiencia del cliente en el servicio de delivery",
    descripcion: [
      "En este episodio de «El peso de la mochila», los chicos abren el debate sobre la realidad del servicio de delivery en la voz de los propios clientes. A través de relatos y experiencias reales, analizamos los desafíos cotidianos del servicio: diferencias en las tarifas, cobros por encima del precio real, entregas en malas condiciones y la falta de canales de comunicación efectivos.",
      "El servicio de delivery necesita transparencia, respeto y consideración mutua para lograr una relación justa entre clientes y repartidores.",
    ],
    /** fragmento literal de la descripción que se resalta visualmente */
    destacado: "transparencia, respeto y consideración mutua",
  },
};

/**
 * REPORTAJE AUDIOVISUAL — DESACTIVADO TEMPORALMENTE.
 * Con `false`, el apartado no aparece en el menú, el menú móvil, el pie ni la portada,
 * y /audiovisual responde 404. Sus archivos y componentes se conservan:
 * para recuperarlo basta con cambiarlo a `true`.
 */
export const AUDIOVISUAL_PUBLICADO = false;

/** Reportaje audiovisual: todavía sin enlace. */
export const reportajeAudiovisual: MedioYouTube = {
  youtubeUrl: null,
  titulo: null,
  descripcion: null,
};

/** Extrae el id de un enlace de YouTube. Devuelve null si el enlace no es válido. */
export function idDeYouTube(url: string | null): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname === "/watch") id = u.searchParams.get("v");
      else {
        const m = u.pathname.match(/^\/(embed|shorts|live)\/([^/?#]+)/);
        id = m ? m[2] : null;
      }
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}
