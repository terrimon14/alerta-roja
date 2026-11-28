/**
 * ════════════════════════════════════════════════════════════════
 *  EQUIPO DE INVESTIGACIÓN
 * ════════════════════════════════════════════════════════════════
 * Nombres y fotografías tomados de los retratos entregados por el equipo
 * (public/images/equipo/). Cada archivo llevaba el nombre de su integrante;
 * aquí se escriben con el nombre de pila primero y sin añadir tildes que no
 * estaban en el archivo.
 *
 * Para cambiar una foto: copia el retrato en public/images/equipo/ (vertical,
 * con proporción cercana a 4:5) y escribe su ruta en `foto`.
 * Mientras `foto` sea null se muestra un monograma gráfico con las iniciales.
 *
 * `funcion` y `bio`: déjalos en null hasta tener el texto aprobado por el equipo.
 * No se publica ningún texto inventado.
 */

export type Integrante = {
  /** Nombre(s) de pila */
  nombres: string;
  apellidos: string;
  foto: string | null;
  /** Encuadre de la foto (object-position), p. ej. "50% 30%" para subir la cara */
  foco?: string;
  funcion: string | null;
  bio: string | null;
};

export const nombreCompleto = (p: Pick<Integrante, "nombres" | "apellidos">) => `${p.nombres} ${p.apellidos}`;

const foto = (archivo: string) => `/images/equipo/${archivo}.png`;

export const equipo: Integrante[] = [
  { nombres: "Pablo Brandon", apellidos: "Rueda Carrasco", foto: foto("pablo-brandon-rueda-carrasco"), funcion: null, bio: null },
  { nombres: "Oscar Grover", apellidos: "Cespedes Rojas", foto: foto("oscar-grover-cespedes-rojas"), funcion: null, bio: null },
  { nombres: "Virginia", apellidos: "Soliz Conde", foto: foto("virginia-soliz-conde"), funcion: null, bio: null },
  { nombres: "Liliana", apellidos: "Duran Servantes", foto: foto("liliana-duran-servantes"), funcion: null, bio: null },
  { nombres: "Kevin", apellidos: "Ulunque Magne", foto: foto("kevin-ulunque-magne"), funcion: null, bio: null },
  { nombres: "Denis", apellidos: "Vasquez Sanabria", foto: foto("denis-vasquez-sanabria"), funcion: null, bio: null },
  { nombres: "Vania", apellidos: "Montaño Apaza", foto: foto("vania-montano-apaza"), funcion: null, bio: null },
  { nombres: "Lino", apellidos: "Lafuente Fernández", foto: foto("lino-lafuente-fernandez"), funcion: null, bio: null },
  { nombres: "Ana Belén", apellidos: "Quisbert Reynaga", foto: foto("ana-belen-quisbert-reynaga"), funcion: null, bio: null },
  { nombres: "Ricardo", apellidos: "Rivera Fuentes", foto: foto("ricardo-rivera-fuentes"), funcion: null, bio: null },
];
