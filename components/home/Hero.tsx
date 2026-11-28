import Image from "next/image";
import { fotos, logo } from "@/content/fotos";
import { Profundidad } from "@/components/motion/Profundidad";
import { BotonEnlace } from "@/components/ui/BotonEnlace";
import { TituloAnimado } from "@/components/motion/TituloAnimado";
import { Difuminado } from "@/components/motion/Difuminado";
import { VideoPortada } from "./VideoPortada";

/**
 * Portada cinematográfica: la mochila como protagonista y el cuadrado rojo enmarca la caja.
 * Entrada orquestada: la foto se asienta (CSS), «El peso» y «de la» suben desde una
 * máscara y las letras de «mochila» caen con su peso y rebotan; después aparecen,
 * con desenfoque, el antetítulo, la frase y el botón. La foto se desplaza levemente
 * con el scroll (GSAP, solo escritorio). Sobre ella, el video de fondo (VideoPortada);
 * si no se puede reproducir, la foto queda como respaldo.
 */
export function Hero() {
  const f = fotos.mochila;
  return (
    <section aria-labelledby="titulo-portada" className="group/portada relative isolate flex min-h-[calc(100svh-var(--nav-h))] flex-col overflow-hidden bg-noche">
      {/* La foto ocupa el lado derecho en escritorio, para que la mochila no quede bajo el titular */}
      <div className="absolute inset-y-0 right-0 -z-20 w-full overflow-hidden lg:w-[62%]">
        <Profundidad intensidad={10}>
          <Image
            src={f.src}
            alt={f.alt}
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="entrada-foto object-cover brightness-[0.7] contrast-[1.08] grayscale-[35%] max-lg:brightness-[0.5]"
            style={{ objectPosition: "38% 50%" }}
          />
        </Profundidad>
        {/* El cuadrado rojo: la caja térmica como marco */}
        <div
          aria-hidden="true"
          className="entrada-suave pointer-events-none absolute top-[58%] left-[45%] hidden aspect-square w-[min(30vw,25rem)] -translate-x-1/2 -translate-y-1/2 border-[3px] border-rojo lg:block"
        />
      </div>
      {/* Video de fondo a sección completa (encima de la foto, que queda como respaldo) */}
      <VideoPortada />
      {/* Iluminación de la foto: transición a negro hacia el texto, viñeta inferior y luz roja tenue.
          Cuando el video se reproduce, cede el paso al velo propio del video. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 transition-opacity duration-[1200ms] group-has-[[data-video=activo]]/portada:opacity-0 bg-[radial-gradient(60%_55%_at_85%_10%,rgb(237_46_41/0.14),transparent_70%),linear-gradient(0deg,var(--color-noche)_0%,transparent_40%)] lg:bg-[radial-gradient(60%_55%_at_85%_10%,rgb(237_46_41/0.14),transparent_70%),linear-gradient(90deg,var(--color-noche)_38%,rgb(0_3_7/0.55)_50%,transparent_70%),linear-gradient(0deg,var(--color-noche)_0%,transparent_35%)]"
      />

      <div className="gutter mx-auto flex w-full max-w-[96rem] flex-1 flex-col justify-end gap-8 pt-16 pb-[clamp(3rem,8vh,6rem)]">
        <Difuminado alCargar retardo={0.1} className="flex items-center gap-4">
          <Image src={logo.src} width={56} height={54} alt={logo.alt} />
          <p className="etiqueta text-gris">Alerta Roja · Investigación · Cochabamba, Bolivia</p>
        </Difuminado>

        <h1 id="titulo-portada" className="titular text-[clamp(4.5rem,15vw,14rem)] leading-[0.8] text-blanco">
          <TituloAnimado
            alCargar
            efecto="linea"
            retardo={0.25}
            escalon={0.16}
            lineas={[{ texto: "El peso" }, { texto: "de la" }, { texto: "mochila", className: "text-rojo", efecto: "caida" }]}
          />
        </h1>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Difuminado as="p" alCargar retardo={1.3} className="max-w-[44ch] text-[clamp(1.1875rem,1.5vw,1.4375rem)] leading-snug text-blanco">
            Detrás de cada entrega hay un precio que se comunica, otro que se paga y una diferencia que no siempre llega a
            conocimiento de quien realiza el pedido.
          </Difuminado>
          <Difuminado alCargar retardo={1.45}>
            <BotonEnlace href="#informacion">Explorar investigación</BotonEnlace>
          </Difuminado>
        </div>
      </div>
    </section>
  );
}
