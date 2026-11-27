import { Revelar } from "@/components/motion/Revelar";
import { TituloAnimado } from "@/components/motion/TituloAnimado";

/** Cifras nacionales citadas en el informe, con su fuente tal como aparece en el texto. */
const cifras = [
  {
    valor: "86,8 %",
    texto: "de la población ocupada en Bolivia tenía un empleo informal durante 2024.",
    fuente: "UDAPE",
  },
  { valor: "83 %", texto: "fue la informalidad en el área urbana.", fuente: "UDAPE" },
  {
    valor: "872.550",
    texto: "motocicletas registró el parque automotor boliviano durante 2024.",
    fuente: "INE",
  },
  {
    valor: "394.000 → 443.000",
    texto: "personas ocupadas en transporte y almacenamiento en el área urbana, de junio de 2024 a junio de 2025.",
    fuente: "BCB, Informe de Estabilidad Financiera (julio de 2025)",
  },
];

export function CifrasContexto({ tono = "papel" }: { tono?: "papel" | "noche" }) {
  const papel = tono === "papel";
  return (
    <figure className={`my-16 xl:-mx-16 2xl:-mx-28 ${papel ? "text-carbon" : "text-blanco"}`}>
      <figcaption className={`etiqueta mb-6 ${papel ? "text-rojo-oscuro" : "text-rojo"}`}>El contexto en cifras</figcaption>
      <dl className={`grid border-t-2 sm:grid-cols-2 ${papel ? "border-carbon" : "border-blanco"}`}>
        {cifras.map((c, i) => (
          <Revelar efecto="emerger"
            key={c.valor}
            retardo={i * 0.06}
            className={`flex flex-col gap-3 border-b py-8 sm:pr-8 ${papel ? "border-carbon/20" : "border-gris/20"}`}
          >
            <dt className={`titular text-[clamp(2.75rem,5vw,4.25rem)] tabular-nums ${papel ? "text-rojo-oscuro" : "text-rojo"}`}>
              {/* la cifra crece desde la base, como un nivel (mismo texto, sin contar números intermedios) */}
              <TituloAnimado lineas={c.valor} efecto="ecualizador" retardo={0.15 + i * 0.06} />
            </dt>
            <dd className="flex flex-col gap-2">
              <span className="max-w-[40ch] text-[1.125rem] leading-snug">{c.texto}</span>
              <span className={`font-mono text-[0.8125rem] ${papel ? "text-carbon/75" : "text-gris"}`}>Fuente: {c.fuente}</span>
            </dd>
          </Revelar>
        ))}
      </dl>
      <p className={`mt-4 max-w-[62ch] font-mono text-[0.8125rem] leading-relaxed ${papel ? "text-carbon/75" : "text-gris"}`}>
        Como advierte el informe, estas cifras describen el mercado laboral y el transporte en general; no corresponden
        exclusivamente a repartidores.
      </p>
    </figure>
  );
}
