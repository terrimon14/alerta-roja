import Image from "next/image";
import type { CasoCobro } from "@/content/radiografia";

/**
 * Imagen representativa de cada producto. Sin fotografía, es una ilustración en línea
 * (rotulada como tal) con el lenguaje gráfico del sitio: trazo blanco cálido sobre
 * negro azulado y un acento rojo. Con `caso.foto`, muestra la fotografía real.
 */
export function IlustracionProducto({ caso, className = "", compacta = false }: { caso: CasoCobro; className?: string; compacta?: boolean }) {
  return (
    <figure className={`relative isolate overflow-hidden bg-noche ${className}`}>
      {caso.foto ? (
        <Image src={caso.foto} alt={caso.producto} fill sizes="(min-width: 1024px) 30rem, 100vw" className="object-cover" />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_70%_20%,rgb(111_35_34/0.55),transparent_70%),linear-gradient(160deg,var(--color-carbon),var(--color-noche)_80%)]"
          />
          <svg
            viewBox="0 0 200 150"
            // En las tarjetas (compacta) el dibujo es decorativo: el nombre ya está en el texto
            {...(compacta ? { "aria-hidden": true } : { role: "img", "aria-label": `Ilustración: ${caso.producto}` })}
            className="absolute inset-0 size-full p-[8%] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
            fill="none"
            stroke="#EAEAE2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {DIBUJOS[caso.ilustracion]}
          </svg>
          {!compacta && (
            <figcaption className="absolute right-3 bottom-3 font-mono text-[0.6875rem] tracking-[0.12em] text-gris/70 uppercase">
              Ilustración
            </figcaption>
          )}
        </>
      )}
    </figure>
  );
}

const DIBUJOS: Record<CasoCobro["ilustracion"], React.ReactNode> = {
  // Tres botellas de cerveza y la cantidad del pedido
  cervezas: (
    <g>
      {[62, 100, 138].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 14 : 22})`} strokeOpacity={i === 1 ? 1 : 0.6}>
          <path d="M-6 0h12v16c0 4 10 8 10 18v66c0 5-4 8-8 8h-16c-4 0-8-3-8-8V34c0-10 10-14 10-18z" />
          <path d="M-6 6h12" />
          <rect x="-12" y="52" width="24" height="26" rx="2" stroke={i === 1 ? "#ED2E29" : "#EAEAE2"} />
        </g>
      ))}
      <text x="164" y="40" fill="#ED2E29" stroke="none" fontWeight="800" fontSize="22" style={{ fontFamily: "var(--font-display)" }}>
        ×24
      </text>
    </g>
  ),
  // Pastilla de jabón con espuma
  jabon: (
    <g>
      <rect x="48" y="62" width="104" height="52" rx="18" />
      <path d="M62 76c10-6 28-8 42-6" strokeOpacity="0.6" />
      <rect x="74" y="80" width="52" height="18" rx="4" stroke="#ED2E29" />
      {[
        [60, 46, 9],
        [80, 36, 6],
        [138, 44, 11],
        [158, 30, 6],
        [116, 32, 5],
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} strokeOpacity="0.55" />
      ))}
    </g>
  ),
  // Hamburguesa en capas
  hamburguesas: (
    <g>
      <path d="M46 70c0-24 24-40 54-40s54 16 54 40z" />
      <path d="M70 48h2M92 42h2M114 46h2M130 54h2" strokeOpacity="0.6" />
      <path d="M42 80c10 6 18-6 29 0s18-6 29 0 18-6 29 0 18-6 29 0" stroke="#ED2E29" />
      <rect x="44" y="88" width="112" height="12" rx="6" strokeOpacity="0.75" />
      <path d="M48 108h104c0 10-8 16-18 16H66c-10 0-18-6-18-16z" />
      <text x="160" y="36" fill="#ED2E29" stroke="none" fontWeight="800" fontSize="22" style={{ fontFamily: "var(--font-display)" }}>
        ×8
      </text>
    </g>
  ),
  // Mandil con tirantes y bolsillo
  mandil: (
    <g>
      <path d="M78 20c0 12 8 20 22 20s22-8 22-20" strokeOpacity="0.6" />
      <path d="M78 40h44v18l18 4v62c0 4-3 6-6 6H66c-3 0-6-2-6-6V62l18-4z" />
      <path d="M60 66c-12 0-20 4-26 10M140 66c12 0 20 4 26 10" strokeOpacity="0.6" />
      <rect x="84" y="88" width="32" height="22" rx="2" stroke="#ED2E29" />
      <path d="M100 40v14" strokeOpacity="0.5" />
    </g>
  ),
};
