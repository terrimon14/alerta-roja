import Link from "next/link";
import { navegacion, navegacionComplementaria } from "@/content/navegacion";
import { Logo } from "@/components/ui/Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-gris/15 bg-noche">
      <div className="gutter mx-auto grid max-w-[96rem] gap-12 py-16 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col gap-5">
          <Logo size={44} />
          <p className="titular text-[clamp(2.5rem,6vw,4.5rem)] text-blanco">
            El peso de <span className="text-rojo">la mochila</span>
          </p>
          <p className="max-w-[46ch] text-base text-gris">
            Una investigación de Alerta Roja sobre el servicio de delivery en Cochabamba, Bolivia.
          </p>
        </div>
        <nav aria-label="Pie de página" className="grid gap-10 self-end sm:grid-cols-2 md:gap-14">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[0.75rem] tracking-[0.12em] text-gris/70 uppercase">Apartados</p>
            <ol className="flex flex-col gap-1">
              {navegacion.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="etiqueta flex items-baseline gap-3 py-1 text-gris transition-colors hover:text-blanco">
                    <span className="text-rojo">{String(n.numero).padStart(2, "0")}</span>
                    {n.etiqueta}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[0.75rem] tracking-[0.12em] text-gris/70 uppercase">Más de la investigación</p>
            <ul className="flex flex-col gap-1">
              {navegacionComplementaria.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="etiqueta block py-1 text-gris transition-colors hover:text-blanco">
                    {c.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <div className="gutter mx-auto flex max-w-[96rem] flex-wrap justify-between gap-4 border-t border-gris/15 py-6 font-mono text-[0.8125rem] text-gris">
        <span>© Alerta Roja</span>
        <span>Cochabamba, Bolivia</span>
      </div>
    </footer>
  );
}
