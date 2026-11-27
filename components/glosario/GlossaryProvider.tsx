"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { GlossaryPopover } from "./GlossaryPopover";

export type GlosarioAbierto = { id: string; ancla: HTMLElement; instancia: string; porTeclado: boolean } | null;

type Ctx = {
  abierto: GlosarioAbierto;
  abrir: (id: string, ancla: HTMLElement, instancia: string, porTeclado: boolean) => void;
  cerrar: (devolverFoco?: boolean) => void;
};

const GlosarioCtx = createContext<Ctx | null>(null);

/** Solo puede haber una ventana del glosario abierta a la vez. */
export function GlossaryProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [estado, setAbierto] = useState<(NonNullable<GlosarioAbierto> & { ruta: string }) | null>(null);
  // Al cambiar de página, la ventana abierta en la página anterior deja de mostrarse.
  const abierto: GlosarioAbierto = estado && estado.ruta === pathname ? estado : null;
  const actual = useRef<GlosarioAbierto>(null);

  useEffect(() => {
    actual.current = abierto;
  }, [abierto]);

  const abrir = useCallback<Ctx["abrir"]>(
    (id, ancla, instancia, porTeclado) => {
      setAbierto((prev) =>
        prev?.instancia === instancia && prev.ruta === pathname ? null : { id, ancla, instancia, porTeclado, ruta: pathname },
      );
    },
    [pathname],
  );

  const cerrar = useCallback((devolverFoco = false) => {
    const prev = actual.current;
    if (prev && devolverFoco) prev.ancla.focus({ preventScroll: true });
    setAbierto(null);
  }, []);

  const valor = useMemo(() => ({ abierto, abrir, cerrar }), [abierto, abrir, cerrar]);

  return (
    <GlosarioCtx.Provider value={valor}>
      {children}
      <GlossaryPopover abierto={abierto} cerrar={cerrar} />
    </GlosarioCtx.Provider>
  );
}

export function useGlosario() {
  const ctx = useContext(GlosarioCtx);
  if (!ctx) throw new Error("useGlosario debe usarse dentro de <GlossaryProvider>");
  return ctx;
}
