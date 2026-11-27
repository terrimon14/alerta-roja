import Link from "next/link";
import { navegacion } from "@/content/navegacion";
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
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-10 gap-y-3 self-end sm:grid-cols-3 md:grid-cols-2">
          {navegacion.map((n) => (
            <Link key={n.href} href={n.href} className="etiqueta py-1 text-gris transition-colors hover:text-blanco">
              {n.etiqueta}
            </Link>
          ))}
          <Link href="/glosario" className="etiqueta py-1 text-gris transition-colors hover:text-blanco">
            Glosario
          </Link>
        </nav>
      </div>
      <div className="gutter mx-auto flex max-w-[96rem] flex-wrap justify-between gap-4 border-t border-gris/15 py-6 font-mono text-[0.8125rem] text-gris">
        <span>© Alerta Roja</span>
        <span>Cochabamba, Bolivia</span>
      </div>
    </footer>
  );
}
