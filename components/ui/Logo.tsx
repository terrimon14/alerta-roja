import Image from "next/image";
import { logo } from "@/content/fotos";

type Props = {
  size?: number;
  conTexto?: boolean;
  className?: string;
  priority?: boolean;
  /** Giro de moneda en 3D sobre el eje vertical, con un resplandor rojo sutil (solo en el navbar). */
  moneda?: boolean;
};

/** Logo de Alerta Roja tal como lo entregó el equipo (sin modificaciones). */
export function Logo({ size = 36, conTexto = true, className = "", priority = false, moneda = false }: Props) {
  const alto = Math.round((size * logo.height) / logo.width);
  const alt = conTexto ? "" : logo.alt;
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {moneda ? (
        // Caja de tamaño fijo: el giro y el resplandor no alteran el layout del navbar.
        // Dos caras con el mismo archivo: la trasera va girada 180° para que, al dar la
        // vuelta, el logo se vea al derecho (no en espejo), como una moneda.
        // La estructura (apilado de caras, 3D y caras traseras ocultas) va en utilidades del
        // propio componente; globals.css solo aporta la animación y el halo.
        // Una vuelta cada 3,6 s (lineal). El halo va y vuelve en cada media vuelta (1,8 s):
        // se estrecha y se apaga cuando la moneda está de perfil. Sin animación si el
        // visitante prefiere movimiento reducido (motion-safe).
        <span
          className="relative isolate inline-block shrink-0 overflow-visible [perspective:320px]"
          style={{ width: size, height: alto }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[3px] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(237_46_41/0.5)_55%,rgb(237_46_41/0.15)_80%,transparent_100%)] opacity-35 motion-safe:[animation:moneda-luz_0.9s_ease-in-out_infinite_alternate]"
          />
          <span className="absolute inset-0 block [transform-style:preserve-3d] motion-safe:[animation:moneda-giro_3.6s_linear_infinite] motion-safe:will-change-transform">
            <Image
              src={logo.src}
              width={size}
              height={alto}
              alt={alt}
              priority={priority}
              className="absolute inset-0 block size-full [-webkit-backface-visibility:hidden] [backface-visibility:hidden]"
            />
            <Image
              src={logo.src}
              width={size}
              height={alto}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 block size-full [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            />
          </span>
        </span>
      ) : (
        <Image src={logo.src} width={size} height={alto} alt={alt} priority={priority} className="shrink-0" />
      )}
      {conTexto && (
        <span className="titular text-[1.35rem] leading-none tracking-[0.04em] text-blanco">
          Alerta Roja
        </span>
      )}
    </span>
  );
}
