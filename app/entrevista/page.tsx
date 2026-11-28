import type { Metadata } from "next";
import { BandaApartado, SiguienteApartado } from "@/components/apartados/NavegacionApartados";
import Link from "next/link";
import { PresentacionEntrevista } from "@/components/entrevista/PresentacionEntrevista";
import { Revelar } from "@/components/motion/Revelar";
import { TextoConGlosario } from "@/components/glosario/TextoConGlosario";
import { getEntrevistado, textoFragmento, seccionDeFragmento, verificarTestimonios } from "@/content/entrevista";
import { TestimonioIdentificado } from "@/components/entrevista/TestimonioIdentificado";
import { OtrasVoces } from "@/components/entrevista/OtrasVoces";
import { ResumenEntrevista } from "@/components/entrevista/ResumenEntrevista";
import { entrevista } from "@/content/medios";
import { rutaSeccion } from "@/content/estructura";

export const metadata: Metadata = {
  title: `${entrevista.titulo}: ${entrevista.subtitulo}`,
  description: entrevista.descripcion[0],
};

export default function EntrevistaPage() {
  // Si un testimonio no coincide con el reportaje (nombres, párrafos, cifras), la compilación falla.
  verificarTestimonios();
  // Testimonios del entrevistado citados en el reportaje escrito (texto literal del informe)
  const enElReportaje = getEntrevistado(entrevista.entrevistado);

  return (
    <>
      <BandaApartado href="/entrevista" />
      <PresentacionEntrevista variante="pagina" />
      {/* Resumen de la entrevista con José Serpa: ficha, temas, vehículos y mensaje final */}
      <ResumenEntrevista />

      {enElReportaje && (
        <section aria-labelledby="t-en-el-reportaje" className="bg-blanco text-carbon">
          <div className="gutter mx-auto grid max-w-[96rem] gap-10 py-[clamp(4rem,9vw,7rem)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <Revelar className="flex flex-col gap-4 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
              <p className="etiqueta text-rojo-oscuro">En el reportaje escrito</p>
              <h2 id="t-en-el-reportaje" className="titular text-[clamp(2.5rem,5vw,4.25rem)]">
                Lo que contó {entrevista.entrevistado}
              </h2>
              <p className="max-w-[36ch] text-[1.0625rem] leading-relaxed text-carbon/80">
                Fragmentos del informe en los que aparece su testimonio.
              </p>
            </Revelar>
            <ol className="flex flex-col gap-10">
              {enElReportaje.fragmentos.map((f) => {
                const sec = seccionDeFragmento(f);
                return (
                  <li key={`${f.seccion}-${f.parrafo}`}>
                    <Revelar as="figure" className="flex flex-col gap-3 border-l-2 border-rojo pl-6">
                      <blockquote className="prosa max-w-[64ch]">
                        <p>
                          <TextoConGlosario texto={textoFragmento(f)} />
                        </p>
                      </blockquote>
                      {sec && (
                        <figcaption className="font-mono text-[0.8125rem] text-carbon/80">
                          Fragmento de la sección{" "}
                          <Link href={rutaSeccion(sec.id)} className="underline decoration-rojo-oscuro underline-offset-4 hover:text-rojo-oscuro">
                            {String(sec.numero).padStart(2, "0")}. {sec.tituloCorto}
                          </Link>
                        </figcaption>
                      )}
                    </Revelar>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      )}

      {/* Testimonios escritos: personas identificadas en el reportaje, en este orden */}
      <TestimonioIdentificado persona={getEntrevistado("Iván")} numero={2} estiloNombre="caida" tono="noche" />
      <TestimonioIdentificado persona={getEntrevistado("Pablo")} numero={3} estiloNombre="deslizar" tono="carbon" invertido />

      {/* Experiencias sin nombre */}
      <OtrasVoces />

      <SiguienteApartado href="/entrevista" />
    </>
  );
}
