import { NEW_POSTS } from './new-posts.js';
import { REJA_POSTS } from './reja-posts.js';
// Guías del blog. Cada entrada agrega /blog/<slug>, se prerrenderiza y entra al
// sitemap automáticamente (scripts/prerender.mjs). El contenido usa datos del
// catálogo de RUVER; no se publican precios prometidos ni disponibilidad.
export const BLOG_INDEX = {
  path: '/blog',
  label: 'Blog',
  title: 'Blog RUVER | Guías de mallas, bandejas y riego',
  description: 'Guías para elegir malla antiáfido, raschel, antimaleza, antihelada, bandejas almacigueras y cinta de riego, con los pasos de cotización del catálogo RUVER.',
};

const EXISTING_POSTS = [
  {
    path: '/blog/raschel-porcentaje-de-sombra',
    slug: 'raschel-porcentaje-de-sombra',
    title: 'Porcentajes de sombra de la malla raschel | Blog RUVER',
    headline: 'Malla raschel: qué significa cada porcentaje de sombra',
    description: 'Porcentajes de malla raschel de 35 a 90 %, anchos de 2,10 y 4,20 m y colores del catálogo RUVER. Qué confirmar antes de cotizar según cultivo y exposición.',
    date: '2026-10-26',
    dateLabel: '26 de octubre de 2026',
    category: '/malla-raschel',
    modified: '2026-11-30',
    modifiedLabel: '30 de noviembre de 2026',
    sections: [
      { heading: 'Qué es la malla raschel', paragraphs: [
        'La malla raschel es una red tejida de polietileno de alta densidad. En el catálogo de RUVER se usa para sombreaderos, cortavientos, cierres, estacionamientos y secado de fruta.',
      ] },
      { heading: 'Porcentajes de sombra disponibles', paragraphs: [
        'El catálogo trabaja con sombras del 35 % al 90 %, en verde, negro, verde oscuro, blanco, beige, azul, gris y combinados azul y blanco o verde y blanco. Un porcentaje mayor bloquea más luz, pero la elección correcta depende del cultivo, la exposición y el objetivo del proyecto, no de un número máximo por principio.',
      ], list: [
        'Sombra media (35 a 50 %): reforzar luminosidad en viveros y manejos donde sigue siendo prioritario el paso de luz.',
        'Sombra alta (65 a 90 %): sombreaderos, cierres laterales y usos donde conviene reducir con fuerza la radiación directa.',
        'Cada uso se confirma con la ficha del formato elegido antes de pagar; no todo proyecto pide el porcentaje más alto.',
      ] },
      { heading: 'Medidas del catálogo', paragraphs: [
        'Los formatos combinan anchos de 2,10 m y 4,20 m con rollos de 50 y 100 metros. En la página de la categoría puedes compararlos con su precio neto y el total con IVA.',
      ] },
      { heading: 'Cómo comparar raschel de 65 % y 80 %', paragraphs: [
        'Si comparas dos mallas medidas bajo condiciones equivalentes, una de 80 % proporciona más sombra nominal que una de 65 %. Esa diferencia no indica por sí sola la temperatura bajo la malla ni cuál es mejor para un cultivo: revisa la ficha de cada producto y las necesidades de luz y ventilación.',
        'Para comparar formatos, el catálogo incluye raschel negro de 65 % y de 80 % en rollos de 2,10 × 100 m. Cada rollo tiene 210 m² de superficie nominal; la cobertura útil puede ser menor al considerar uniones, fijación y recortes. Confirma las características y disponibilidad antes de cotizar.',
      ] },
      { heading: 'Qué revisar antes de cotizar', paragraphs: [
        'Mide la superficie a cubrir, define el porcentaje objetivo con quien cultiva y revisa la sujeción y los encuentros entre paños. Envíanos el porcentaje, el ancho, el largo y la cantidad de rollos para confirmar disponibilidad y flete antes del pago.',
      ], list: [
        'Mensaje de ejemplo: «Hola, quiero cotizar malla raschel 65 % verde, 2,10 x 100 m, 4 rollos para Quillota».',
      ] },
    ],
  },
  {
    path: '/blog/antiafido-40-o-50-mesh',
    slug: 'antiafido-40-o-50-mesh',
    title: 'Malla antiáfido 40 o 50 mesh | Blog RUVER',
    headline: 'Malla antiáfido: ¿40 mesh o 50 mesh?',
    description: 'Compara malla antiáfido 40 y 50 mesh por poro, sombra y formato de rollo antes de cotizar. Guía del catálogo RUVER con precios y pasos de pedido.',
    date: '2026-10-26',
    dateLabel: '26 de octubre de 2026',
    category: '/malla-antiafido',
    modified: '2026-12-07',
    modifiedLabel: '7 de diciembre de 2026',
    sections: [
      { heading: 'Para qué sirve la malla antiáfido', paragraphs: [
        'La malla se utiliza como barrera física frente a insectos en estructuras de cultivo. Su adecuación depende de la plaga objetivo, el poro real, el cierre de accesos y la ventilación necesaria. No se puede garantizar control de trips u otras plagas únicamente por indicar 40 o 50 mesh; confirma la ficha técnica y el manejo con tu asesor.',
      ] },
      { heading: '40 mesh (16/10): formato de referencia', paragraphs: [
        'La referencia 16/10 de 4 × 100 m figura con 110 g/m², 24 % de sombra y poros de 0,39 × 0,77 mm. El catálogo también lista rollos de 2, 3 y 5 m de ancho en 40 mesh. Confirma la ficha de la variante elegida antes de aplicar estos valores a otro ancho.',
      ] },
      { heading: '50 mesh (20/10): poro más fino', paragraphs: [
        'La referencia 20/10 de 5 × 100 m figura con 125 g/m², 32 % de sombra y poros de 0,27 × 0,77 mm. Una dimensión del poro es menor que en la referencia 40 mesh y la otra se mantiene en 0,77 mm. Para prever la ventilación de la estructura, pide datos de paso de aire y revisa cómo quedará instalada la malla.',
      ], list: [
        'Existe además la variante 50 mesh en color negro del mismo formato de 5 x 100 m.',
      ] },
      { heading: 'Cómo elegir la medida', paragraphs: [
        'Parte de la plaga objetivo y del cultivo: revisa qué combinación de mesh encaja con la ventilación necesaria y el tipo de estructura. Luego decide ancho y largo del rollo según tus paños; los precios por rollo están en la página de la categoría.',
        'Al cotizar, indica las medidas de cada puerta, ventana o paño, cuántas piezas necesitas y la comuna de destino. Pide la ficha del rollo concreto y considera los márgenes de fijación y unión antes de calcular la cantidad.',
      ] },
    ],
  },
  {
    path: '/blog/bandejas-almacigueras-celdas',
    slug: 'bandejas-almacigueras-celdas',
    title: 'Bandejas almacigueras según el cultivo | Blog RUVER',
    headline: 'Bandejas almacigueras: cuál elegir según el cultivo',
    description: 'Bandejas almacigueras de 50, 72, 128, 200 y 288 celdas con el cultivo recomendado en cada caso, y la diferencia entre bandeja suelta y caja de 100.',
    date: '2026-10-26',
    dateLabel: '26 de octubre de 2026',
    category: '/bandejas-almacigueras',
    modified: '2026-11-23',
    modifiedLabel: '23 de noviembre de 2026',
    sections: [
      { heading: 'Por qué importa el número de celdas', paragraphs: [
        'Las bandejas almacigueras ayudan a organizar la producción de plantines y facilitan su manejo durante el trasplante. El número de celdas influye en la capacidad de producción, pero también hay que revisar dimensiones y volumen del alvéolo. El cultivo, el tiempo hasta el trasplante y el manejo ayudan a decidir el formato.',
      ] },
      { heading: 'Elección de alvéolos según cultivo', paragraphs: [
        'La correspondencia del catálogo entre celdas y cultivos recomendados es la siguiente:',
      ], list: [
        '50 celdas: sandía, melón, zapallo y pepino.',
        '72 celdas: cucurbitáceas, frutales y forestales.',
        '128 celdas: tomate, pimiento, ají y berenjena.',
        '200 celdas: lechuga, brócoli, repollo y coliflor.',
        '288 celdas: cebolla, apio, lechuga y aromáticas.',
      ] },
      { heading: 'Bandeja suelta o caja de 100', paragraphs: [
        'El catálogo vende la bandeja por unidad y también en cajas de 100 unidades, con precios netos al costado del total con IVA. Comprueba siempre la presentación de cada variante antes de comprar: el precio de una bandeja suelta no se compone directamente con el de la caja, y el despacho depende del volumen de cajas.',
      ] },
      { heading: 'Ejemplo: cuántas bandejas necesitas', paragraphs: [
        'Para disponer de al menos 1.000 celdas, necesitas 8 bandejas de 128 celdas (1.024 celdas) o 5 bandejas de 200 celdas (1.000 celdas). Calcula el total dividiendo las celdas deseadas entre las celdas por bandeja y redondea hacia arriba.',
        'Este cálculo cuenta espacios de siembra, no plantines logrados: considera germinación y pérdidas según tu experiencia. La cantidad de celdas por sí sola no determina cuál formato conviene; confirma el tamaño del alvéolo y la ficha antes de decidir.',
      ] },
      { heading: 'Qué enviar para cotizar', paragraphs: [
        'Indica el número de celdas y la cantidad que necesitas, más tu comuna. Con eso confirmamos presentación, disponibilidad, flete y plazo antes del pago.',
      ] },
    ],
  },
  {
    path: '/blog/cinta-de-riego-6-mil',
    slug: 'cinta-de-riego-6-mil',
    title: 'Cinta de riego por goteo 6 mil | Blog RUVER',
    headline: 'Cinta de riego por goteo: qué revisar antes de comparar',
    description: 'Compara cinta de riego por goteo 6 mil en rollos de 2.500 metros con goteros a 10, 15 o 20 cm. Calcula los metros y revisa qué datos confirmar antes de cotizar.',
    date: '2026-10-26',
    dateLabel: '26 de octubre de 2026',
    category: '/cintas-de-riego',
    modified: '2026-11-27',
    modifiedLabel: '27 de noviembre de 2026',
    sections: [
      { heading: 'Dónde funciona bien', paragraphs: [
        'El riego por goteo aplica agua cerca de las plantas. La elección de la cinta depende del cultivo, el diseño de las hileras, la calidad del agua y las condiciones de la instalación. Confirma su uso y duración en la ficha técnica del formato elegido.',
      ] },
      { heading: 'Especificaciones del rollo', paragraphs: [
        'Estas son las especificaciones publicadas del formato disponible:',
      ], list: [
        'Espesor indicado en el catálogo: 6 mil. «Mil» es una milésima de pulgada, no un milímetro.',
        'Distancia entre goteros: 10, 15 o 20 cm.',
        'Rollo: 2.500 metros lineales.',
      ] },
      { heading: 'Ejemplo: cuántos metros de cinta necesitas', paragraphs: [
        'Si tienes 10 hileras de 200 metros y usas una línea de cinta por hilera, necesitas 2.000 metros lineales como base. Un rollo nominal de 2.500 metros cubriría esa cantidad en este ejemplo, antes de considerar recortes, pérdidas y otros márgenes.',
        'Este cálculo sirve para preparar la cotización; no determina que la longitud sea compatible con la presión y el caudal de la instalación. Consulta la ficha técnica y revisa el diseño hidráulico antes de comprar.',
      ] },
      { heading: 'Caudal, presión y separación entre goteros', paragraphs: [
        'La separación indica la distancia entre emisores; el caudal describe el agua que entrega cada emisor en determinadas condiciones. La presión de trabajo es otra especificación distinta. Confirma ambos valores y sus condiciones en la ficha del fabricante: el catálogo consultado no acredita aquí un caudal o una presión específicos.',
      ] },
      { heading: 'Datos para cotizar', paragraphs: [
        'Antes de comprar, revisa el diseño hidráulico y la calidad del agua: indica la superficie y el largo de las hileras, la separación entre plantas y la especificación de cinta que necesitas. Esos datos permiten precisar la solicitud; la compatibilidad hidráulica y el filtrado deben contrastarse con la ficha técnica y el diseño de la instalación.',
      ], list: [
        'Mensaje de ejemplo: «Hola, quiero cotizar cinta de riego 6 mil con goteros cada 15 cm para 2.000 metros de hilera; comuna de Quillota».',
      ] },
    ],
  },
  {
    path: '/blog/malla-antimaleza-rollos',
    slug: 'malla-antimaleza-rollos',
    title: 'Malla antimaleza: cuántos rollos necesitas | Blog RUVER',
    headline: 'Malla antimaleza: cómo calcular los rollos para tu superficie',
    description: 'Anchos de 0,70 a 4 metros y largos de 5 a 400 en malla antimaleza RUVER. Cómo calcular la cantidad según superficie, solapes y bordes antes de cotizar.',
    date: '2026-10-26',
    dateLabel: '26 de octubre de 2026',
    category: '/malla-antimaleza',
    modified: '2026-11-20',
    modifiedLabel: '20 de noviembre de 2026',
    sections: [
      { heading: 'Qué resuelve la malla antimaleza', paragraphs: [
        'La malla antimaleza es una barrera física sobre el suelo que reduce la competencia de la maleza alrededor del cultivo. Su resultado depende de la preparación del terreno, la correcta fijación de los paños y el manejo de cultivo; cubre, no elimina el trabajo de deshierbe.',
      ] },
      { heading: 'Anchos y largos disponibles', paragraphs: [
        'El catálogo combina estos anchos y largos en distintos rollos, de modo que el formato se acerque a la geometría del cuadro cultivado:',
      ], list: [
        'Anchos de 0,70, 1, 1,20, 1,40, 1,60, 1,80, 2 y 4 metros.',
        'Largos de 5, 10, 25, 50, 100, 200 y 400 metros.',
        'Los precios por rollo están en la página de la categoría, con el precio neto junto al total con IVA.',
      ] },
      { heading: 'Cálculo paso a paso', paragraphs: [
        'Primero multiplica el ancho útil por la longitud de la hilera para obtener el área por paño; luego compárala con el área que quieres cubrir. La superficie nominal del rollo no equivale siempre a la cobertura útil: considera los solapes entre paños y los recortes de bordes antes de calcular el número de rollos.',
      ], list: [
        'Ejemplo: para un terreno rectangular de 3,80 × 100 m, dos paños de 2 × 100 m colocados a lo largo y con un solape supuesto de 0,20 m cubren 3,80 × 100 m. Se necesitan dos rollos de ese formato para el área base.',
        'Los dos rollos suman 400 m² nominales, pero el solape ocupa 20 m²: quedan 380 m² de cobertura. El ejemplo no incluye margen para bordes, recortes o desniveles; mídelo según tu instalación y consulta la cantidad final antes de comprar.',
      ] },
      { heading: 'Montaje y sujeción', paragraphs: [
        'Nivela el terreno y retira restos vegetales antes de colocar los paños. Fija los bordes al terreno y revisa que los encuentros queden solapados en el sentido que evite el paso de luz y el levantamiento por viento.',
      ] },
      { heading: 'Qué enviar para cotizar', paragraphs: [
        'Indica el ancho y el largo del rollo que encaja con tu cuadro, la cantidad de rollos y tu comuna. Con esos datos confirmamos disponibilidad, flete y plazo antes del pago; el flete se confirma aparte según el destino.',
      ], list: [
        'Mensaje de ejemplo: «Hola, quiero cotizar malla antimaleza de 2 × 100 m, 4 rollos, comuna de Quillota».',
      ] },
    ],
  },
];

const CATEGORY_ANCHORS = {
  '/malla-raschel': 'medidas y precios de malla raschel',
  '/malla-antiafido': 'formatos de malla antiáfido',
  '/malla-antimaleza': 'anchos y precios de malla antimaleza',
  '/malla-antihelada': 'formatos de malla antihelada',
  '/bandejas-almacigueras': 'bandejas por unidad y caja de 100',
  '/cintas-de-riego': 'formatos de cinta de riego disponibles',
};
const IMAGES = {
  '/malla-raschel': ['/images/0914ad0ee180.jpg', 'Sombreadero cubierto con malla raschel'],
  '/malla-antiafido': ['/images/d3615e3d5b46.jpg', 'Tejido de una malla antiáfido'],
  '/malla-antimaleza': ['/images/144daa186560.jpg', 'Malla antimaleza instalada alrededor de plantines'],
  '/malla-antihelada': ['/images/e4209fc7f047.jpg', 'Túneles agrícolas cubiertos con manto antihelada'],
  '/bandejas-almacigueras': ['/images/a5eb8be00dce.jpg', 'Bandejas almacigueras con plantines'],
};

export const BLOG_POSTS = [...EXISTING_POSTS, ...NEW_POSTS, ...REJA_POSTS].map(post => {
  const image = IMAGES[post.category];
  const sections = post.sections.map((section, index) => index === 0 && !section.links ? {
    ...section,
    links: [{ before: 'Para comparar las presentaciones, consulta el ', text: CATEGORY_ANCHORS[post.category], href: post.category, after: ' y confirma disponibilidad antes de pagar.' }],
  } : section);
  return { ...post, sections, modified: post.modified || (post.date > '2026-11-02' ? post.date : '2026-11-02'), modifiedLabel: post.modifiedLabel || (post.date > '2026-11-02' ? post.dateLabel : '2 de noviembre de 2026'),
    ...(image ? { image: image[0], imageAlt: image[1] } : {}),
  };
}).sort((a, b) => b.date.localeCompare(a.date));

export function relatedPosts(post) {
  const categories = post.categories || [post.category];
  return BLOG_POSTS.filter(other => other.path !== post.path && (other.categories || [other.category]).some(category => categories.includes(category))).slice(0, 3);
}

// Utilidades compartidas con la compilación y las pruebas.
export function blogPages() {
  return [BLOG_INDEX, ...BLOG_POSTS];
}
