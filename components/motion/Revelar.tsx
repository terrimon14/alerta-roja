"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Efecto = "subir" | "cortina" | "emerger" | "revelado";

type Props = {
  children: ReactNode;
  efecto?: Efecto;
  as?: ElementType;
  className?: string;
  retardo?: number;
  id?: string;
};

/**
 * Aparición al entrar en pantalla, una sola vez.
 * - "subir": fundido + 16px (usado en ENTREVISTA; se conserva tal cual).
 * - "cortina": la foto se descubre de abajo hacia arriba con clip-path (ENTREVISTA).
 * - "emerger": fundido + subida + desenfoque que se disuelve (bloques de texto del resto del sitio).
 * - "revelado": recorte de abajo hacia arriba y la imagen interior se asienta desde 1,1× (fotos).
 * El contenido es visible sin JavaScript. Con movimiento reducido, "emerger" y
 * "revelado" se limitan a un fundido; "subir" y "cortina" no se animan.
 */
export function Revelar({ children, efecto = "subir", as: Tag = "div", className, retardo = 0, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Lo que ya está a la vista al cargar no se oculta (evita parpadeo tras la hidratación).
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) return;
    const disparo = { trigger: el, start: "top 88%", once: true };
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (efecto === "emerger") {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0, filter: "blur(8px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, delay: retardo, ease: "expo.out", clearProps: "transform,filter", scrollTrigger: disparo },
        );
        return;
      }
      if (efecto === "revelado") {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ delay: retardo, scrollTrigger: disparo });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "expo.inOut", clearProps: "clipPath" },
        );
        if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.8, ease: "expo.out", clearProps: "transform" }, 0);
        return;
      }
      const desde =
        efecto === "cortina"
          ? { clipPath: "inset(18% 0% 0% 0%)", opacity: 0.2 }
          : { y: 16, opacity: 0 };
      const hasta =
        efecto === "cortina"
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.2 }
          : { y: 0, opacity: 1, duration: 0.8 };
      gsap.fromTo(el, desde, {
        ...hasta,
        delay: retardo,
        ease: "expo.out",
        clearProps: "clipPath,transform",
        scrollTrigger: disparo,
      });
    });
    if (efecto === "emerger" || efecto === "revelado") {
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: retardo, ease: "power1.out", scrollTrigger: disparo });
      });
    }
    return () => mm.revert();
  }, [efecto, retardo]);

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
