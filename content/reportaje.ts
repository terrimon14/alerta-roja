/**
 * Texto original de «El peso de la mochila».
 * Fuente: material_fuente/reportaje escrito deliverys.pdf (extraído sin reescribir).
 *
 * Marcado del glosario: [[forma en el texto|id-del-término]]
 * Cada marca corresponde a una palabra subrayada en el PDF original (44 en total; ids según el glosario del equipo).
 * No agregar ni quitar marcas sin revisar el documento fuente.
 */

export type SeccionReportaje = {
  id: string;
  titulo: string;
  parrafos: string[];
};

export const introduccion: string[] = [
  "Pedir comida, bebidas o cualquier otro producto a domicilio se ha convertido en una alternativa cotidiana para quienes buscan ahorrar tiempo y evitar desplazamientos. Basta con realizar una llamada o enviar un mensaje para recibir un pedido en la puerta de casa. Detrás de esta comodidad existe una realidad que muchos consumidores desconocen: algunos repartidores aumentan el precio original de los productos y cobran más de lo que realmente pagaron en el establecimiento.",
  "La investigación “El peso de la mochila” permitió conocer esta práctica desde dentro del [[rubro|rubro]]. A través de entrevistas a repartidores, testimonios de consumidores, seguimientos durante las jornadas laborales y una experiencia de observación desde el interior del servicio, se identificaron distintas formas de aumentar los cobros. También salieron a la luz los gastos que implica trabajar sobre una motocicleta, las diferencias entre quienes se organizan mediante una central y quienes tienen mayor independencia para negociar sus servicios, así como las dificultades que enfrentan en cada entrega.",
  "El propósito no es señalar a todos los trabajadores ni desconocer el esfuerzo que existe detrás de cada pedido. Se trata de mostrar cómo se producen los [[sobreprecios|sobreprecios]], qué razones hay detrás de ellos y cómo la falta de información puede terminar perjudicando al consumidor. Porque detrás de cada entrega hay un precio que se comunica, otro que se paga y una diferencia que no siempre llega a conocimiento de quien realiza el pedido."
];

export const secciones: SeccionReportaje[] = [
  {
    "id": "el-precio-que-cambia",
    "titulo": "El precio que cambia en el camino: el sobrecosto detrás de cada pedido",
    "parrafos": [
      "Uno de los principales hallazgos de la investigación es que el [[sobreprecio|sobreprecio]] no siempre se aplica al servicio de entrega. En algunos pedidos, el [[incremento|incremento]] aparece directamente en el costo del producto que el repartidor compra por encargo. El cliente recibe un precio, lo acepta y realiza el pago sin conocer necesariamente cuánto costó el artículo en el establecimiento comercial. La diferencia entre ambos montos representa una ganancia adicional para quien realiza la compra.",
      "Uno de los casos más claros se registró durante el seguimiento a un repartidor que recibió el encargo de comprar un mandil o delantal. El trabajador encontró el producto en el mercado 25 de Mayo, donde costaba Bs 30. Sin embargo, al comunicarse con el cliente, le informó que el precio era de Bs 45. La persona aceptó el monto y eligió el color que necesitaba. El repartidor realizó la entrega y cobró Bs 45 por el mandil, más Bs 15 por el traslado. En total, el cliente pagó Bs 60 por un producto que había costado Bs 30. De esta manera, el repartidor obtuvo Bs 15 adicionales mediante el incremento aplicado al precio original.",
      "Ese mismo día se identificó una situación similar durante la compra de una hamburguesa cerca de la plazuela Bush. El producto tenía un precio de Bs 12, pero al cliente se le comunicó que costaba Bs 15. A este monto se añadieron Bs 10 por el servicio de entrega. En este caso, el incremento aplicado al precio de la hamburguesa fue de Bs 3, independiente del costo de la carrera.",
      "Otro caso se registró durante la compra de una botella de vino. El producto costaba aproximadamente Bs 35, pero al consumidor se le informó que debía pagar Bs 50 por la bebida, además de la [[tarifa|tarifa]] de entrega. La diferencia fue de alrededor de Bs 15. Al igual que en los anteriores pedidos, el cliente aceptó el precio comunicado por el repartidor, sin conocer el costo que tenía el producto en el establecimiento.",
      "Sin embargo, no todas las compras realizadas durante el seguimiento presentaron esta diferencia. En el pedido de comida de King Dom, por ejemplo, los alimentos tuvieron un costo de Bs 117 y se cobraron Bs 15 por el traslado, alcanzando un total de Bs 132. En este caso, el precio de los productos se mantuvo separado de la tarifa de entrega y no se identificó un incremento adicional. Esta situación permite distinguir dos formas de cobro: una en la que el repartidor comunica por separado el costo de la compra y el servicio, y otra en la que aumenta el precio del producto antes de informar el monto al cliente."
    ]
  },
  {
    "id": "trabajar-sobre-dos-ruedas",
    "titulo": "Trabajar sobre dos ruedas: los gastos que cada repartidor debe cubrir",
    "parrafos": [
      "Para un [[repartidor|repartidor]], la motocicleta es su principal herramienta de trabajo. De ella depende la cantidad de pedidos que puede realizar, las distancias que puede recorrer y el tiempo que necesita para completar una [[jornada|jornada]]. Sin embargo, mantenerla en funcionamiento implica gastos constantes que deben cubrirse independientemente de cuánto dinero consiga con las entregas. La gasolina, los cambios de aceite, las reparaciones y el reemplazo de piezas forman parte de los costos habituales de esta actividad.",
      "José Serpa, uno de los repartidores entrevistados, explicó que destina aproximadamente Bs 80 a la gasolina para dos días de trabajo. A esto se suman los cambios de aceite, que realiza dos veces al mes, con un costo cercano a Bs 100 por litro. Estos pagos se repiten durante el mes y representan una parte de los ingresos que obtiene por las entregas. En una actividad que exige utilizar la motocicleta constantemente, el combustible y el mantenimiento son indispensables para continuar trabajando.",
      "El [[desgaste|desgaste]] también afecta a otras partes del vehículo. Los frenos, las llantas y diferentes piezas requieren revisiones y, cuando presentan fallas, deben repararse o reemplazarse. Las calles con baches, los caminos [[deteriorados|deteriorados]] y los recorridos [[prolongados|prolongados]] pueden acelerar ese desgaste y generar gastos adicionales. Además, una [[avería|avería]] puede dejar al trabajador sin la posibilidad de realizar pedidos mientras la motocicleta permanece fuera de servicio.",
      "Estos gastos también influyen en las zonas que algunos repartidores eligen para trabajar. Durante uno de los seguimientos, un trabajador explicó que prefería realizar entregas en el centro de la ciudad porque conocía mejor las rutas y evitaba sectores donde las condiciones de las calles podían afectar su motocicleta. La elección de los recorridos, por tanto, no depende únicamente de la distancia o de la cantidad de pedidos disponibles, sino también del estado de las vías y del desgaste que puede representar cada trayecto.",
      "A los gastos de mantenimiento se suman las condiciones en las que deben circular. La lluvia, el pavimento resbaladizo, el tráfico y las calles deterioradas exigen mayor precaución y pueden [[prolongar|prolongar]] las entregas. Durante uno de los acompañamientos se observó una situación en la que otros motociclistas estuvieron cerca de [[colisionar|colisionar]] con un camión. Este episodio refleja los riesgos que forman parte de los desplazamientos diarios y las dificultades que enfrentan los trabajadores para cumplir con cada pedido.",
      "Otro gasto identificado durante el seguimiento fue el alquiler del equipo de comunicación conocido como “[[handy|handy]]” o [[radiofrecuencia|radiofrecuencia]]. Uno de los repartidores pagaba Bs 18 diarios por utilizarlo y recibir los pedidos coordinados por una central. Aunque este costo no corresponde al mantenimiento de la motocicleta, representa otro [[desembolso|desembolso]] necesario para desarrollar su actividad.",
      "En conjunto, los testimonios y seguimientos muestran que trabajar como repartidor implica cubrir gastos permanentes, desde el combustible y los repuestos hasta los equipos necesarios para recibir pedidos. Estos costos reducen el dinero que queda después de cada jornada y forman parte de la realidad económica de quienes se dedican a esta actividad."
    ]
  },
  {
    "id": "mas-alla-de-la-tarifa",
    "titulo": "Más allá de la tarifa: cómo algunos repartidores aumentan sus ganancias",
    "parrafos": [
      "Las entrevistas y los seguimientos permitieron identificar que algunos repartidores buscan obtener ganancias adicionales mediante los pedidos que reciben. Esto ocurre cuando, además de cobrar por el traslado, aumentan el precio de los productos que compran por encargo. La diferencia entre lo que pagan en el establecimiento y lo que comunican al cliente se convierte en un [[ingreso|ingreso]] extra que no siempre es visible para el consumidor.",
      "Iván, uno de los trabajadores entrevistados en el parque Demetrio Canelas, explicó que algunos repartidores [[incrementan|incrementan]] los precios, especialmente cuando se trata de bebidas. Como ejemplo, señaló que una cerveza que cuesta entre Bs 10 y Bs 11 puede ofrecerse al consumidor entre Bs 13 y Bs 14. Según su testimonio, muchos clientes aceptan el monto comunicado sin cuestionarlo, lo que facilita que la diferencia quede incorporada al precio final del pedido.",
      "Los horarios también influyen en esta dinámica. De acuerdo con los testimonios recogidos, los viernes, sábados y domingos concentran una mayor cantidad de pedidos, principalmente durante la noche y la madrugada. En esos momentos, algunas personas solicitan bebidas y otros productos mientras se encuentran reunidas o prefieren no salir de sus domicilios. La comodidad de recibir la compra en la puerta de casa hace que algunos consumidores acepten el precio informado sin comprobar cuánto cuesta realmente el producto.",
      "Otra situación identificada durante las entrevistas está relacionada con el tiempo de espera. Iván señaló que algunos repartidores agregan entre Bs 2 y Bs 5 al cobro de la entrega cuando deben permanecer varios minutos en un restaurante o establecimiento hasta que el pedido esté listo. En este caso, el [[recargo|recargo]] se aplica al servicio y no al precio del producto. Por eso, es importante distinguir entre un cobro adicional por el tiempo de espera y un incremento oculto en el costo de la compra.",
      "La distancia y las condiciones del recorrido también pueden influir en el monto de una entrega. Los trayectos largos, la lluvia, las calles en mal estado y las características del pedido pueden exigir más tiempo y esfuerzo. Por ello, algunos trabajadores establecen tarifas diferentes según el servicio que deben realizar. Sin embargo, estos cobros deben comunicarse con claridad para que el cliente conozca cuánto corresponde al traslado y cuánto al producto.",
      "La información que recibe el consumidor es otro elemento importante. Cuando una persona encarga una compra, generalmente no observa cuánto paga el repartidor en el establecimiento. Si el trabajador únicamente comunica un monto final y no presenta un comprobante, el cliente depende de esa información para conocer el costo de su pedido. Esta diferencia de información facilita que algunos incrementos pasen inadvertidos.",
      "Los hallazgos muestran que no todos los cobros adicionales responden a la misma situación. Algunos corresponden al servicio, como el tiempo de espera o las características del recorrido; otros se producen cuando el repartidor aumenta el precio del producto sin comunicar su costo original. Esta última práctica es la que genera el sobreprecio identificado en los casos observados, porque el consumidor termina pagando una diferencia que desconoce."
    ]
  },
  {
    "id": "entre-centrales",
    "titulo": "Entre centrales y trabajo independiente: distintas formas de organizar las entregas",
    "parrafos": [
      "Las entrevistas permitieron identificar que el servicio de [[delivery|delivery]] se desarrolla bajo distintas modalidades de trabajo. Algunos repartidores reciben pedidos mediante una central que organiza las entregas y establece tarifas, mientras que otros tienen mayor libertad para coordinar los [[encargos|encargos]] y negociar los cobros con los clientes. Estas diferencias influyen en la manera de distribuir los pedidos, establecer los precios del traslado y organizar las jornadas laborales.",
      "José Serpa, quien lleva aproximadamente seis años trabajando en el rubro, explicó que recibe pedidos mediante una central y utiliza [[tarifas|tarifas]] establecidas para las [[carreras|carreras]]. Según su testimonio, procura comunicar por separado el precio del producto y el costo del traslado. Su experiencia permite conocer una modalidad en la que la organización de los pedidos y las tarifas de entrega forman parte de un sistema de trabajo coordinado.",
      "Otra [[perspectiva|perspectiva]] surgió durante la entrevista a Pablo, realizada en el parque Lincoln. El repartidor explicó que algunas empresas manejan tarifas mínimas que pueden rondar los Bs 10, incluso cuando el recorrido corresponde apenas una o dos cuadras. Esto significa que el monto de una carrera no siempre depende únicamente de la distancia recorrida, sino también de las tarifas establecidas por la empresa o el sistema de trabajo al que pertenece el repartidor.",
      "En [[contraste|contraste]], los trabajadores que tienen mayor libertad para coordinar sus pedidos pueden manejar de otra manera sus horarios y la cantidad de entregas que realizan. Iván repartidor independiente, entrevistado en el parque Demetrio Canelas, señaló que busca ganar alrededor de Bs 150 al día y que, en jornadas favorables, puede alcanzar los Bs 250. También indicó que puede realizar entre diez y doce entregas por turno y calculó que sus ingresos mensuales pueden aproximarse a Bs 4.250.",
      "Las estimaciones de otros trabajadores muestran que los ingresos pueden variar considerablemente. Uno de los repartidores entrevistados calculó que una jornada completa puede generar entre Bs 250 y Bs 350, mientras que sus ganancias mensuales pueden situarse entre Bs 2.500 y Bs 5.000. Estas cantidades dependen de la temporada, los días trabajados y la cantidad de pedidos que reciben, además de los gastos que deben cubrir para mantenerse activos.",
      "Los testimonios muestran que no existe una sola forma de organizar el trabajo de delivery. Mientras algunos repartidores dependen de [[centrales|centrales]] o empresas que distribuyen los pedidos y establecen [[tarifas|tarifas]], otros tienen mayor [[autonomía|autonomía]] para organizar sus jornadas. Estas modalidades también se reflejan en sus ingresos y en el margen de decisión que tienen sobre los servicios que realizan. Comprender estas diferencias permite observar que detrás de cada entrega existen distintas condiciones laborales y formas de generar ingresos."
    ]
  },
  {
    "id": "el-comprobante-que-falta",
    "titulo": "El comprobante que falta: la transparencia detrás de cada compra",
    "parrafos": [
      "La falta de [[comprobantes|comprobantes]] en algunos pedidos dificulta que los consumidores puedan verificar cuánto costaron realmente los productos que reciben. Durante los seguimientos se identificaron compras en las que los clientes conocieron únicamente el monto comunicado por el repartidor, sin contar con un documento que respaldara el precio pagado en el establecimiento. En contraste, durante una compra en una farmacia, el repartidor entregó los medicamentos junto con el recibo, lo que permitió conocer el costo de los productos.",
      "En los pedidos donde no se presentó un comprobante, los consumidores aceptaron el monto informado sin tener una referencia directa del precio original. Esta situación limita su posibilidad de comprobar si el dinero cobrado corresponde al valor de la compra o si se incorporó alguna diferencia adicional. Cuando tampoco se separan los conceptos, resulta más difícil identificar cuánto corresponde al producto y cuánto al servicio de entrega.",
      "Una situación distinta se registró durante una compra en una farmacia. En esa ocasión, el repartidor entregó los medicamentos junto con el [[recibo|recibo]] a una persona adulta mayor. El documento permitió conocer cuánto costaban los productos adquiridos y distinguir ese monto del servicio de traslado. En este pedido no se identificó un incremento adicional en el precio de los medicamentos.",
      "La comparación entre ambas experiencias muestra la importancia de respaldar cada compra con información clara. Cuando el consumidor recibe el comprobante y conoce por separado el precio del producto y la tarifa de entrega, puede verificar cuánto está pagando por cada concepto. En cambio, cuando únicamente se le comunica una cifra final, queda sujeto a la información proporcionada por el repartidor y tiene menos posibilidades de reconocer una diferencia en el precio original."
    ]
  },
  {
    "id": "lo-que-viven-los-consumidores",
    "titulo": "Lo que viven los consumidores: entre la comodidad, los reclamos y la confianza",
    "parrafos": [
      "Las experiencias recogidas durante la investigación muestran que los inconvenientes del servicio de delivery pueden afectar tanto a los [[consumidores|consumidores]] como a los repartidores. Mientras algunos clientes enfrentan tarifas inesperadas, demoras o problemas con los productos recibidos, los trabajadores también relataron situaciones en las que no recibieron el pago completo o tuvieron que asumir las consecuencias de pedidos abandonados.",
      "Una de las experiencias compartidas corresponde a una persona que quería pedir un postre y recibió dos cotizaciones diferentes por el servicio de entrega: una de Bs 15 y otra de Bs 10. Finalmente decidió no realizar el pedido. Este caso muestra que el costo del traslado puede influir directamente en la decisión de compra y que algunos consumidores comparan las tarifas antes de solicitar el servicio.",
      "Otro testimonio corresponde a un grupo de amigos que, durante una reunión de madrugada, pidió una bebida porque consideró que utilizar un delivery resultaba más [[económico|económico]] que tomar un taxi. Sin embargo, al día siguiente advirtieron que la botella no contaba con [[registro sanitario|registro sanitario]], lo que generó preocupación sobre la [[procedencia|procedencia]] y las [[condiciones|condiciones]] del producto. La experiencia refleja que recibir un pedido también implica confiar en que el [[artículo|artículo]] entregado cumple con las condiciones esperadas.",
      "Entre los inconvenientes mencionados por los consumidores también aparecieron retrasos, productos que llegan en malas condiciones, cobros inesperados y dificultades para comunicarse con los repartidores. Estas situaciones afectan la experiencia de quienes utilizan el servicio, especialmente cuando el pedido no llega en el tiempo acordado o el monto que deben pagar es diferente al que esperaban.",
      "También se compartió el testimonio de una persona que habría enviado un vestido de diseñador valorado en aproximadamente Bs 5.000 y no volvió a recuperarlo. Según el relato, el repartidor dejó de responder y la propietaria tuvo que continuar pagando el vestido en cuotas. Esta experiencia, compartida durante la investigación, refleja la preocupación de algunos consumidores por la responsabilidad sobre los objetos que entregan para su traslado.",
      "Las dificultades también se presentan del lado de los repartidores. José Serpa recordó un encargo cercano a Bs 500 en el que el cliente pagó solamente la mitad y luego dejó de responder. También relató otro caso en el que quedaron dos sándwiches sin recoger. Estas situaciones muestran que los trabajadores pueden enfrentar pérdidas económicas cuando los clientes incumplen los [[acuerdos|acuerdos]] o abandonan los pedidos.",
      "Los testimonios reflejan que la confianza es una parte importante del servicio, pero puede verse afectada cuando no se cumplen los acuerdos o surgen problemas que ninguna de las partes logra resolver. Para los consumidores, la preocupación puede estar en el precio, el estado del producto o la entrega; para los repartidores, en el pago y la responsabilidad de los clientes. Así, los [[inconvenientes|inconvenientes]] no se limitan al momento de recibir un pedido, sino que también influyen en la relación entre quienes solicitan y quienes realizan el servicio."
    ]
  },
  {
    "id": "contexto-laboral",
    "titulo": "El delivery en el contexto laboral boliviano: una realidad que va más allá de cada pedido",
    "parrafos": [
      "El empleo informal representó el 86,8 % de la población ocupada en Bolivia durante 2024, mientras que en el área urbana alcanzó el 83 %, según datos de la Unidad de Análisis de Políticas Sociales y Económicas ([[UDAPE|udape]]). Estas cifras permiten situar el trabajo de delivery dentro de un mercado laboral en el que la [[informalidad|informalidad]] tiene una presencia importante, aunque no representan exclusivamente a las personas que se dedican a realizar entregas.",
      "El dato corresponde al estudio “Análisis de la población ocupada, desocupada e inactiva en Bolivia entre los años 2015 y 2024”, elaborado por [[UDAPE|udape]]. Su importancia para esta investigación está en que permite comprender el contexto laboral más amplio en el que se desarrollan actividades como el delivery, caracterizadas por distintas formas de organización y condiciones de trabajo.",
      "Por otra parte, el Instituto Nacional de Estadística ([[INE|ine]]) registró 872.550 motocicletas en el parque automotor boliviano durante 2024. Este dato permite [[dimensionar|dimensionar]] la presencia de este medio de transporte en el país, utilizado también como herramienta de trabajo en diferentes actividades.",
      "A su vez, el Banco Central de Bolivia ([[BCB|bcb]]), en su “Informe de Estabilidad Financiera” de julio de 2025, señaló que la población ocupada urbana en transporte y almacenamiento pasó de 394.000 personas en junio de 2024 a 443.000 en junio de 2025. Aunque esta cifra incluye diferentes ocupaciones y no corresponde únicamente a repartidores, ofrece una referencia sobre la actividad laboral vinculada al transporte."
    ]
  }
];

/**
 * Conclusión: los dos últimos párrafos del documento, que cierran la investigación.
 * En el PDF siguen al apartado «El delivery en el contexto laboral boliviano» sin
 * subtítulo propio; aquí se separan solo para presentarlos como cierre. Texto y orden intactos.
 */
export const conclusion: string[] = [
  "Los datos nacionales ayudan a comprender el contexto en el que se desarrolla el servicio, pero los seguimientos y testimonios de esta investigación permiten observar lo que ocurre en cada pedido. El precio final puede reunir el costo del producto, la tarifa de entrega y otros cobros relacionados con el servicio. La diferencia está en la manera en que se informa cada monto: cuando el consumidor conoce cuánto cuesta la compra y cuánto debe pagar por el traslado, puede identificar el valor de cada concepto; cuando esa información no se explica, el sobreprecio puede quedar oculto en el total.",
  "Por lo tanto, la mochila del delivery no carga únicamente alimentos, bebidas o encargos. También lleva los gastos, los riesgos y las dificultades que forman parte de cada jornada. Sin embargo, cuando el precio de un producto aumenta sin que el consumidor conozca el costo original, la falta de transparencia termina afectando la confianza en el servicio. Cobrar por el traslado es parte del trabajo y merece ser reconocido, pero informar con claridad cuánto cuesta cada concepto también es un derecho de quien realiza el pedido. Al final, detrás de cada entrega hay dos partes que esperan un trato justo: quien trabaja para llevar el pedido y quien paga por recibirlo. Porque el verdadero peso de la mochila no está solamente en lo que transporta, sino en todo lo que hay detrás de cada entrega.",
];

export const TITULO_REPORTAJE = "El peso de la mochila";

export function getSeccion(id: string): SeccionReportaje {
  const s = secciones.find((x) => x.id === id);
  if (!s) throw new Error(`Sección inexistente: ${id}`);
  return s;
}
