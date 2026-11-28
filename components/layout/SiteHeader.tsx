"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navegacion, navegacionComplementaria, type ItemNav } from "@/content/navegacion";
import { Logo } from "@/components/ui/Logo";
import { bloquearScroll } from "@/lib/scroll";

function estaActivo(pathname: string, item: ItemNav, seccionVisible: string | null) {
  if (pathname === "/") return !!item.ancla && seccionVisible === item.ancla;
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

/** En la portada, detecta qué sección está en pantalla para marcarla en el menú. */
function useSeccionVisible(activo: boolean) {
  const [visible, setVisible] = useState<string | null>(null);
  useEffect(() => {
    if (!activo) return;
    const elementos = navegacion
      .map((n) => (n.ancla ? document.getElementById(n.ancla) : null))
      .filter((e): e is HTMLElement => !!e);
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setVisible(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    elementos.forEach((e) => obs.observe(e));
    return () => {
      obs.disconnect();
      setVisible(null);
    };
  }, [activo]);
  return visible;
}

export function SiteHeader() {
  const pathname = usePathname();
  // El menú queda asociado a la ruta en la que se abrió: al navegar, se cierra solo.
  const [menuEnRuta, setMenuEnRuta] = useState<string | null>(null);
  const menuAbierto = menuEnRuta === pathname;
  const setMenuAbierto = (v: boolean | ((prev: boolean) => boolean)) => {
    const valor = typeof v === "function" ? v(menuAbierto) : v;
    setMenuEnRuta(valor ? pathname : null);
  };
  // Cierra al elegir cualquier opción: las anclas de la misma ruta no cambian el pathname.
  // Se libera el scroll de inmediato para que Lenis/el navegador puedan ir al ancla.
  const cerrarMenu = () => {
    bloquearScroll(false);
    setMenuEnRuta(null);
  };
  const seccionVisible = useSeccionVisible(pathname === "/");
  const reducir = useReducedMotion();
  const idMenu = useId();

  useEffect(() => {
    bloquearScroll(menuAbierto);
    if (!menuAbierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuEnRuta(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      bloquearScroll(false);
    };
  }, [menuAbierto]);

  return (
    <header className="sticky top-0 z-50 border-b border-gris/15">
      {/* Fondo con desenfoque en una capa propia: si estuviera en el <header>, el
          backdrop-filter convertiría al header en el contenedor del menú móvil fijo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-noche/90 backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-noche"
      />
      {/* Barra de progreso de lectura (CSS scroll-driven; solo en el reportaje escrito) */}
      {pathname === "/reportaje" && (
        <div aria-hidden="true" className="progreso-lectura absolute inset-x-0 bottom-[-1px] h-[2px] bg-rojo" />
      )}
      <div className="gutter mx-auto flex h-[var(--nav-h)] max-w-[96rem] items-center justify-between gap-6">
        <Link href="/" aria-label="Alerta Roja · Inicio" className="shrink-0">
          <Logo size={34} priority moneda />
        </Link>

        {/* Escritorio */}
        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navegacion.map((item) => (
              <ItemEscritorio
                key={item.href}
                item={item}
                activo={estaActivo(pathname, item, seccionVisible)}
                pathname={pathname}
                reducir={!!reducir}
              />
            ))}
            <MasEscritorio pathname={pathname} reducir={!!reducir} />
          </ul>
        </nav>

        {/* Móvil */}
        <button
          type="button"
          className="etiqueta flex min-h-11 items-center gap-3 px-2 text-blanco xl:hidden"
          aria-expanded={menuAbierto}
          aria-controls={idMenu}
          onClick={() => setMenuAbierto((v) => !v)}
        >
          {menuAbierto ? "Cerrar" : "Menú"}
          <span aria-hidden="true" className="relative block h-3 w-6">
            <span
              className={`absolute left-0 h-[2px] w-6 bg-blanco transition-transform duration-200 ${
                menuAbierto ? "top-[5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-[2px] w-6 bg-rojo transition-transform duration-200 ${
                menuAbierto ? "top-[5px] -rotate-45" : "top-[10px]"
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {menuAbierto && (
          <motion.nav
            id={idMenu}
            aria-label="Principal"
            // data-lenis-prevent: con el menú abierto Lenis está detenido y anula todo gesto de
            // desplazamiento (rueda y táctil) salvo en los contenedores marcados así.
            data-lenis-prevent
            className="menu-movil fixed inset-x-0 top-[var(--nav-h)] bottom-0 max-h-[calc(100dvh-var(--nav-h))] touch-pan-y overflow-x-hidden overflow-y-auto overscroll-contain bg-noche xl:hidden"
            initial={reducir ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducir ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            <ul className="gutter flex min-w-0 flex-col pb-[max(2rem,env(safe-area-inset-bottom))] pt-4">
              {navegacion.map((item) => {
                const activo = estaActivo(pathname, item, seccionVisible);
                return (
                  <li key={item.href} className="border-b border-gris/15">
                    <Link
                      href={item.href}
                      onClick={cerrarMenu}
                      aria-current={activo ? "page" : undefined}
                      className={`flex min-h-14 items-center justify-between gap-4 py-3 ${activo ? "text-rojo" : "text-blanco"}`}
                    >
                      <span className="flex flex-col gap-1">
                        <span className="font-mono text-[0.75rem] tracking-[0.12em] text-gris uppercase">
                          {String(item.numero).padStart(2, "0")} · {item.categoria}
                        </span>
                        <span className="titular text-[1.875rem] leading-[0.95]">{item.etiqueta}</span>
                      </span>
                      <span aria-hidden="true" className="font-mono text-base text-gris">→</span>
                    </Link>
                    {item.hijos && (
                      <ol className="mb-4 flex flex-col gap-1 border-l border-rojo/60 pl-4">
                        {item.hijos.map((h) => (
                          <li key={h.href}>
                            <Link
                              href={h.href}
                              onClick={cerrarMenu}
                              aria-current={pathname === h.href ? "page" : undefined}
                              className={`flex min-h-11 items-baseline gap-3 py-1 text-lg ${
                                pathname === h.href ? "text-rojo" : "text-gris"
                              }`}
                            >
                              <span className="font-mono text-sm">{String(h.numero).padStart(2, "0")}</span>
                              {h.etiqueta}
                            </Link>
                          </li>
                        ))}
                      </ol>
                    )}
                  </li>
                );
              })}
              <li className="pt-6">
                <p className="etiqueta mb-2 text-gris/80">Más de la investigación</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-1">
                  {navegacionComplementaria.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={cerrarMenu}
                        aria-current={pathname === c.href ? "page" : undefined}
                        className={`etiqueta inline-flex min-h-11 items-center underline decoration-rojo underline-offset-4 ${
                          pathname === c.href ? "text-blanco" : "text-gris"
                        }`}
                      >
                        {c.etiqueta}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function ItemEscritorio({
  item,
  activo,
  pathname,
  reducir,
}: {
  item: ItemNav;
  activo: boolean;
  pathname: string;
  reducir: boolean;
}) {
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const abierto = abiertoEn === pathname;
  const setAbierto = (v: boolean | ((prev: boolean) => boolean)) => {
    const valor = typeof v === "function" ? v(abierto) : v;
    setAbiertoEn(valor ? pathname : null);
  };
  const contRef = useRef<HTMLLIElement>(null);
  const idSub = useId();

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (!contRef.current?.contains(e.target as Node)) setAbiertoEn(null);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbiertoEn(null);
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, [abierto]);

  const enlace = (
    <Link
      href={item.href}
      aria-current={activo ? "page" : undefined}
      title={`${String(item.numero).padStart(2, "0")} · ${item.categoria}`}
      className={`relative flex h-[var(--nav-h)] items-center px-2.5 font-display text-[1rem] font-semibold uppercase tracking-[0.05em] whitespace-nowrap transition-colors duration-200 ${
        activo ? "text-blanco" : "text-gris hover:text-blanco"
      }`}
    >
      {item.etiqueta}
      {activo && (
        <motion.span
          layoutId="indicador-nav"
          aria-hidden="true"
          className="absolute inset-x-3 bottom-3 h-[2px] bg-rojo"
          transition={reducir ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.1 }}
        />
      )}
    </Link>
  );

  if (!item.hijos) return <li>{enlace}</li>;

  return (
    <li
      ref={contRef}
      className="relative flex items-center"
      onMouseEnter={() => setAbierto(true)}
      onMouseLeave={() => setAbierto(false)}
    >
      {enlace}
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls={idSub}
        aria-label="Ver secciones del reportaje escrito"
        onClick={() => setAbierto((v) => !v)}
        className="-ml-2 flex size-8 items-center justify-center text-gris hover:text-blanco"
      >
        <span aria-hidden="true" className={`text-xs transition-transform duration-200 ${abierto ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      <AnimatePresence>
        {abierto && (
          <motion.div
            id={idSub}
            className="absolute left-0 top-full w-[24rem] border border-gris/20 bg-noche p-2 shadow-[0_24px_48px_-12px_rgb(0_3_7/0.8)]"
            initial={reducir ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          >
            <ol>
              {item.hijos.map((h) => (
                <li key={h.href}>
                  <Link
                    href={h.href}
                    aria-current={pathname === h.href ? "page" : undefined}
                    className={`group flex items-baseline gap-4 px-3 py-3 transition-colors duration-150 hover:bg-carbon ${
                      pathname === h.href ? "text-rojo" : "text-blanco"
                    }`}
                  >
                    <span className="font-mono text-sm text-gris group-hover:text-rojo">
                      {String(h.numero).padStart(2, "0")}
                    </span>
                    <span className="titular text-[1.5rem]">{h.etiqueta}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/** «Más»: secciones complementarias (Información, Audiovisual, Equipo, Glosario). */
function MasEscritorio({ pathname, reducir }: { pathname: string; reducir: boolean }) {
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const abierto = abiertoEn === pathname;
  const contRef = useRef<HTMLLIElement>(null);
  const idSub = useId();
  const activo = navegacionComplementaria.some((c) => pathname === c.href);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (!contRef.current?.contains(e.target as Node)) setAbiertoEn(null);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbiertoEn(null);
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, [abierto]);

  return (
    <li
      ref={contRef}
      className="relative ml-1 flex items-center border-l border-gris/20 pl-1"
      onMouseEnter={() => setAbiertoEn(pathname)}
      onMouseLeave={() => setAbiertoEn(null)}
    >
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls={idSub}
        onClick={() => setAbiertoEn(abierto ? null : pathname)}
        className={`flex h-[var(--nav-h)] items-center gap-1.5 px-2.5 font-display text-[1rem] font-semibold uppercase tracking-[0.05em] transition-colors duration-200 ${
          activo || abierto ? "text-blanco" : "text-gris hover:text-blanco"
        }`}
      >
        Más
        <span aria-hidden="true" className={`text-xs transition-transform duration-200 ${abierto ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      <AnimatePresence>
        {abierto && (
          <motion.div
            id={idSub}
            className="absolute right-0 top-full w-[17rem] border border-gris/20 bg-noche p-2 shadow-[0_24px_48px_-12px_rgb(0_3_7/0.8)]"
            initial={reducir ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          >
            <ul>
              {navegacionComplementaria.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    aria-current={pathname === c.href ? "page" : undefined}
                    className={`block px-3 py-3 font-display text-[1.125rem] font-semibold uppercase tracking-[0.04em] transition-colors duration-150 hover:bg-carbon ${
                      pathname === c.href ? "text-rojo" : "text-blanco"
                    }`}
                  >
                    {c.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
