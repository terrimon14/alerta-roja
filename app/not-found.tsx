import { BotonEnlace } from "@/components/ui/BotonEnlace";

export default function NoEncontrado() {
  return (
    <section className="gutter mx-auto flex min-h-[70svh] max-w-[96rem] flex-col justify-center gap-8 py-24">
      <p className="etiqueta text-rojo">Error 404</p>
      <h1 className="titular text-[clamp(3.5rem,10vw,8rem)] text-blanco">Esta página no existe</h1>
      <div>
        <BotonEnlace href="/">Volver a la portada</BotonEnlace>
      </div>
    </section>
  );
}
