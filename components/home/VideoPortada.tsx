"use client";

import { useEffect, useRef, useState } from "react";

/** Video entregado por el equipo (public/video/moto.mp4, 1920×1080, sin modificar). */
const VIDEO = "/video/moto.mp4";

/**
 * Fondo audiovisual de la portada. Va en una capa detrás del contenido (-z) y
 * sin eventos de puntero, de modo que nunca tapa el titular, los botones ni el navbar.
 *
 * Carga: el <video> se pinta sin `src`; la fuente se asigna después del evento
 * `load` de la página (no compite con el titular ni con las fuentes). No se carga
 * con movimiento reducido ni con «ahorro de datos»: en esos casos, o si el navegador
 * bloquea la reproducción automática, queda la foto de la portada como respaldo.
 * Se pausa cuando la portada sale de pantalla o la pestaña está oculta.
 * Silenciado (sin audio), en bucle, en línea en móviles y sin controles.
 */
export function VideoPortada() {
  const ref = useRef<HTMLVideoElement>(null);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conexion = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reducir.matches || conexion?.saveData) return;

    let visible = true;
    let cancelado = false;
    const reproducir = () => {
      if (cancelado || !visible || document.hidden) return;
      v.play().catch(() => {
        // Reproducción automática bloqueada: se mantiene la foto de respaldo.
      });
    };
    const cargar = () => {
      if (cancelado || v.src) return;
      v.src = VIDEO;
      reproducir();
    };

    const alReproducir = () => setActivo(true);
    const alFallar = () => setActivo(false);
    v.addEventListener("playing", alReproducir);
    v.addEventListener("error", alFallar);

    if (document.readyState === "complete") cargar();
    else window.addEventListener("load", cargar, { once: true });

    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) reproducir();
      else v.pause();
    });
    obs.observe(v);
    const alCambiarVisibilidad = () => (document.hidden ? v.pause() : reproducir());
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    // Si el visitante activa la reducción de movimiento con la página abierta, se detiene.
    const alCambiarPreferencia = () => {
      if (reducir.matches) {
        v.pause();
        setActivo(false);
      }
    };
    reducir.addEventListener("change", alCambiarPreferencia);

    return () => {
      cancelado = true;
      window.removeEventListener("load", cargar);
      v.removeEventListener("playing", alReproducir);
      v.removeEventListener("error", alFallar);
      obs.disconnect();
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
      reducir.removeEventListener("change", alCambiarPreferencia);
      v.pause();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-video={activo ? "activo" : undefined}
      className={`pointer-events-none absolute inset-0 -z-20 overflow-hidden transition-opacity duration-[1200ms] ease-[var(--ease-out)] ${
        activo ? "opacity-100" : "opacity-0"
      }`}
    >
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        className="size-full object-cover object-[45%_50%] grayscale-[25%] lg:object-[50%_45%]"
      />
      {/* Legibilidad: velo general + degradado de Alerta Roja (noche → carbón, con un toque de rojo oscuro) */}
      <div className="absolute inset-0 bg-noche/45" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-noche)_0%,rgb(0_3_7/0.75)_30%,transparent_65%),radial-gradient(70%_60%_at_85%_10%,rgb(111_35_34/0.35),transparent_70%)] lg:bg-[linear-gradient(90deg,var(--color-noche)_0%,rgb(0_3_7/0.82)_28%,rgb(34_34_34/0.35)_60%,transparent_85%),linear-gradient(0deg,var(--color-noche)_0%,transparent_45%),radial-gradient(60%_55%_at_85%_10%,rgb(111_35_34/0.4),transparent_70%)]" />
    </div>
  );
}
