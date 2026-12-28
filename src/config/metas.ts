type PageMeta = { title: string; description: string };

const metas: Record<string, PageMeta> = {
  "/": {
    title: "Sellos de garantía de PVC | Película termoencogible | CDMX",
    description: "Fabricamos sellos de garantía de PVC y película termoencogible en CDMX. Conozca las opciones de impresión y elija el formato que necesita para su envase.",
  },
  "/404.html": {
    title: "Página no encontrada | Sello de Garantía",
    description: "La dirección que buscó ya no está disponible. Puede volver al inicio, consultar el catálogo de sellos de garantía y mangas de PVC o solicitar una cotización.",
  },
  "/aviso-de-privacidad/": {
    title: "Aviso de privacidad | Datos personales y derechos ARCO",
    description: "Consulte qué datos personales recaba Tumipack México SA de CV para cotizaciones y pedidos, cómo se utilizan y cómo ejercer sus derechos ARCO.",
  },
  "/blog/": {
    title: "Blog de película PVC | Guías de sellado y empaque",
    description: "Encuentre guías sobre película de PVC termoencogible, selección de calibres, cálculo de material para producción y diferencias entre mangas y etiquetas.",
  },
  "/blog/5-industrias-sellos-garantia-pvc/": {
    title: "Usos de los sellos de PVC | Del agua a los cosméticos",
    description: "Descubra cómo se usan los sellos de garantía y la película de PVC para envasar agua, vinos, alimentos, productos farmacéuticos y artículos de cuidado personal.",
  },
  "/blog/calcular-cantidad-pelicula-pvc/": {
    title: "Calculadora de película PVC | Metros por pedido",
    description: "Calcule cuántos metros de película de PVC necesita para sus envases con la fórmula, los ejemplos por tipo de envase y el margen de desperdicio de la guía.",
  },
  "/blog/calcular-pelicula-pvc-produccion/": {
    title: "Consumo de película PVC | Planeación de la producción",
    description: "Estime la película de PVC para una corrida de producción a partir del tamaño del envase y el número de piezas. Ajuste la previsión por merma y picos de demanda.",
  },
  "/blog/calibre-pelicula-pvc-produccion/": {
    title: "Espesor de película PVC | Selección por tipo de producción",
    description: "Compare los cuatro calibres de película de PVC por sus aplicaciones, velocidad de línea y resistencia. La tabla muestra qué espesor conviene para su envase.",
  },
  "/blog/certificaciones-iso-fda-sedeco/": {
    title: "Documentación para película PVC | ISO, FDA y SEDECO",
    description: "Conozca los documentos y las pruebas de migración que aborda la guía sobre película de PVC, junto con preguntas para revisar la información de un proveedor.",
  },
  "/blog/como-elegir-calibre-pelicula-pvc/": {
    title: "Calibres de 40 a 80 micras | Película PVC en línea",
    description: "Consulte la tabla de calibres de película de PVC de 40 a 80 micras y contraste sus usos según el envase, el sector y la velocidad de la línea de empaque.",
  },
  "/blog/errores-comunes-seleccion-pelicula-pvc/": {
    title: "Selección de película PVC | Diez errores de compra",
    description: "Revise diez errores al elegir película termoencogible, desde comprar solo por precio hasta pasar por alto las pruebas de calibre y compatibilidad con la línea.",
  },
  "/blog/escala-produccion-pelicula-pvc/": {
    title: "Producción con película PVC | Crecimiento de la línea",
    description: "Revise qué cambia al aumentar el volumen de producción con película de PVC, cómo planear los ajustes de línea y qué papel tiene la capacitación del equipo.",
  },
  "/blog/impresion-rotograbado-6-tintas/": {
    title: "Rotograbado en película PVC | Impresión a seis tintas",
    description: "Conozca cómo se imprime la película de PVC por rotograbado, cómo intervienen el registro y los colores directos y cómo elegir entre cuatro y seis tintas.",
  },
  "/blog/industrias-que-usan-sellos-pvc-mexico/": {
    title: "Sellos de PVC en México | Del frasco a la válvula de gas",
    description: "Explore las aplicaciones de los sellos de PVC en farmacéutica, alimentos, agua embotellada, vinos y gas, con ejemplos de envases y preguntas por industria.",
  },
  "/blog/manga-retractil-vs-etiqueta-adhesiva/": {
    title: "Manga retráctil o etiqueta adhesiva | Costos y acabados",
    description: "Compare una manga retráctil con una etiqueta adhesiva según el acabado, el costo y la forma del envase. Revise los materiales y calibres que describe la guía.",
  },
  "/blog/mantenimiento-tunel-calor-industrial/": {
    title: "Mantenimiento de túneles de calor | Calendario de revisión",
    description: "Organice la revisión del túnel de calor para película de PVC. La guía explica las señales de alerta, el mantenimiento preventivo y cuándo detener el equipo.",
  },
  "/blog/normativa-cofepris-sellos-farmaceuticos/": {
    title: "Envases de medicamentos | Guía sobre sellos y COFEPRIS",
    description: "Revise las preguntas sobre inviolabilidad, selección de materiales y documentación de proveedores que aborda la guía de sellos para envases de medicamentos.",
  },
  "/blog/normativa-cofepris-sellos-garantia/": {
    title: "Sellos de garantía y COFEPRIS | Auditoría farmacéutica",
    description: "Consulte los temas de la guía sobre sellos para medicamentos, desde la evidencia de apertura hasta la documentación de la película de PVC para una auditoría.",
  },
  "/blog/pelicula-pvc-vs-etiqueta-adhesiva/": {
    title: "Película PVC o etiqueta adhesiva | Costo por pieza",
    description: "Compare película termoencogible y etiqueta adhesiva según el costo por pieza, la durabilidad y el aspecto del envase antes de elegir un sistema de etiquetado.",
  },
  "/blog/sellos-garantia-personalizados-mexico/": {
    title: "Sellos de PVC personalizados | Diseño e impresión en México",
    description: "Conozca cómo se personaliza un sello de garantía de PVC con su logotipo, qué elementos se pueden imprimir y qué pasos sigue el diseño antes de la fabricación.",
  },
  "/contacto/": {
    title: "Contacto con la planta | Sello de Garantía",
    description: "Encuentre el teléfono, correo electrónico, WhatsApp y horario de atención de Sello de Garantía, además del mapa para ubicar la planta en Iztapalapa, CDMX.",
  },
  "/cotizar/": {
    title: "Cotización de sellos y empaques | Película de PVC",
    description: "Solicite una cotización de sellos, mangas o película de PVC. Indique el producto de interés, la cantidad aproximada, el calibre y las opciones de impresión.",
  },
  "/industrias/": {
    title: "Sellos de garantía por industria | Aplicaciones del PVC",
    description: "Explore las aplicaciones de sellos de garantía y película de PVC en envases de agua, alimentos, medicamentos, vinos, productos naturales y gas en México.",
  },
  "/industrias/agua-embotellado/": {
    title: "Sellos para agua embotellada | Garrafones y botellas",
    description: "Compare los sellos de PVC para garrafones retornables y botellas de agua. Conozca las opciones de calibre y presentación para el envase de su purificadora.",
  },
  "/industrias/alimentos-bebidas/": {
    title: "Sellos para alimentos y bebidas | Salsas y conservas",
    description: "Conozca las presentaciones de sellos de PVC para envases de salsas, conservas y bebidas, y las opciones de impresión para identificar su producto en el anaquel.",
  },
  "/industrias/farmaceutica/": {
    title: "Sellos para laboratorios | Envases farmacéuticos",
    description: "Conozca los sellos de garantía de PVC para envases de medicamentos, sus opciones de impresión y qué revisar al elegir un sello para su laboratorio.",
  },
  "/industrias/gas-petroquimica/": {
    title: "Sellos para gas LP | Válvulas y envases de químicos",
    description: "Revise las aplicaciones de sellos de PVC para válvulas de gas LP y envases de productos químicos, con opciones de calibre según el manejo de cada recipiente.",
  },
  "/industrias/productos-naturales/": {
    title: "Sellos para suplementos | Vitaminas y productos naturales",
    description: "Explore los sellos de PVC para frascos de vitaminas, suplementos y productos naturales, así como las opciones de impresión para identificar sus presentaciones.",
  },
  "/industrias/vinos-licores/": {
    title: "Cápsulas para vinos y licores | Acabados para botellas",
    description: "Compare cápsulas y sellos de PVC para botellas de vino, mezcal, tequila y otros licores. Explore las opciones de acabado e impresión para presentar su bebida.",
  },
  "/nosotros/": {
    title: "Tumipack México | Fabricación de sellos de garantía",
    description: "Conozca la historia del taller de sellos de garantía y cómo se fabrica un pedido de PVC, desde el diseño de la pieza hasta el control de calidad y la entrega.",
  },
  "/productos/": {
    title: "Catálogo de PVC termoencogible | Productos y maquinaria",
    description: "Explore el catálogo de sellos de garantía, mangas, etiquetas, preformas y película de PVC en rollo, junto con la maquinaria para aplicarlos a sus envases.",
  },
  "/productos/aplicadora-automatica/": {
    title: "Aplicadora automática de mangas PVC | Integración en línea",
    description: "Revise cómo una aplicadora automática coloca mangas y sellos de PVC, qué interviene en el cambio de formato y cómo se integra con la línea de producción.",
  },
  "/productos/aplicadora-semiautomatica/": {
    title: "Aplicadora de mangas con pedal | Operación semiautomática",
    description: "Conozca el ciclo de la aplicadora semiautomática de mangas de PVC, desde la carga del envase y la activación del pedal hasta el corte de la película por calor.",
  },
  "/productos/bobina-impresa-automatica/": {
    title: "Bobina impresa de PVC | Aplicación automática",
    description: "Configure una bobina impresa para su máquina automática según el ancho del material y las dimensiones del carrete. Revise las opciones de color en rotograbado.",
  },
  "/productos/bobina-medida-personalizada/": {
    title: "Bobinas de PVC a medida | Ancho y sentido de embobinado",
    description: "Especifique el ancho de la película de PVC, el diámetro del núcleo, el largo del rollo y el sentido de embobinado según el formato que utiliza su máquina.",
  },
  "/productos/capsula-licor/": {
    title: "Cápsulas para botellas de licor | Colores metálicos",
    description: "Explore los formatos de cápsula de PVC para botellas de licor y compare las opciones de acabados metálicos e impresión según el tapón y la presentación.",
  },
  "/productos/capsula-mezcal/": {
    title: "Cápsulas para mezcal | Envases de destilados artesanales",
    description: "Conozca las cápsulas de PVC para botellas de mezcal, sotol y raicilla. Revise los formatos de cuello, los colores y la compatibilidad con tapones artesanales.",
  },
  "/productos/capsula-vino/": {
    title: "Cápsulas de PVC para vino | Formatos de cierre y acabados",
    description: "Elija una cápsula de PVC para botellas de vino según la altura del cuello y el tipo de cierre. Compare las presentaciones lisas e impresas y sus acabados.",
  },
  "/productos/etiqueta-datos-legales/": {
    title: "Etiqueta de PVC con datos legales | Códigos y trazabilidad",
    description: "Conozca las opciones para imprimir la tabla nutrimental, los datos legales y los códigos de barras o QR sobre una etiqueta de PVC termoencogible para envases.",
  },
  "/productos/etiqueta-diseno-personalizado/": {
    title: "Diseño de etiquetas retráctiles | Vista previa en 3D",
    description: "Revise cómo se prepara el diseño de una etiqueta de PVC para la forma de su envase, desde el ajuste del arte hasta la vista previa tridimensional de la pieza.",
  },
  "/productos/etiqueta-promocional/": {
    title: "Etiquetas promocionales de PVC | Campañas y temporadas",
    description: "Explore las etiquetas retráctiles para campañas de temporada, lanzamientos y ediciones limitadas. Revise el diseño y la producción de cada tiraje.",
  },
  "/productos/etiqueta-retractil-completa/": {
    title: "Etiqueta retráctil de cuerpo completo | Impresión 360°",
    description: "Conozca la etiqueta de PVC que envuelve el cuerpo completo del envase y cómo se aplica sin adhesivo. Revise las opciones de diseño e impresión en rotograbado.",
  },
  "/productos/etiqueta-retractil-parcial/": {
    title: "Etiqueta retráctil parcial | Cobertura por zona",
    description: "Elija qué parte del envase cubrir con una etiqueta retráctil de PVC. Revise las alturas recomendadas y las opciones para combinarla con una etiqueta adhesiva.",
  },
  "/productos/etiqueta-seguridad/": {
    title: "Etiqueta de seguridad de PVC | Holograma integrado",
    description: "Conozca cómo se incorpora el holograma en una etiqueta retráctil de PVC y cómo se aprecia la manipulación del envase en medicamentos y licores.",
  },
  "/productos/etiquetas-impresas/": {
    title: "Etiquetas impresas de PVC | Formatos y personalización",
    description: "Compare etiquetas retráctiles de cuerpo completo y parciales, opciones con datos legales u holograma y servicios de diseño e impresión en rotograbado sobre PVC.",
  },
  "/productos/manga-completa-impresa/": {
    title: "Manga impresa de PVC | Diseño de cuerpo completo",
    description: "Revise cómo se prepara el diseño para una manga de cuerpo completo, cómo se imprime la película de PVC en rotograbado y cómo se distribuye el arte en el envase.",
  },
  "/productos/manga-completa-lisa/": {
    title: "Manga lisa de cuerpo completo | Película transparente",
    description: "Conozca la manga retráctil transparente que cubre todo el cuerpo del envase. Consulte los calibres, los diámetros y los equipos compatibles para su aplicación.",
  },
  "/productos/manga-latas-metalicos/": {
    title: "Manga retráctil para latas | Aluminio y hojalata",
    description: "Consulte cómo aplicar mangas de PVC sobre latas de aluminio y hojalata, qué papel tiene la temperatura y qué opciones de personalización admite este formato.",
  },
  "/productos/manga-multipak/": {
    title: "Manga multipak de PVC | Agrupación de envases",
    description: "Agrupe dos, cuatro o seis envases en una unidad de venta con una manga multipak de PVC. Conozca los anchos y las opciones de diseño para el conjunto.",
  },
  "/productos/manga-parcial/": {
    title: "Manga parcial de PVC | Cuello, base y zona de etiqueta",
    description: "Revise las zonas del envase que puede cubrir una manga parcial de PVC, los acabados lisos o impresos y las formas de combinarla con una etiqueta adhesiva.",
  },
  "/productos/manga-perforacion-apertura/": {
    title: "Manga de PVC con perforación | Apertura y retiro",
    description: "Explore los tipos de perforación disponibles para una manga retráctil de PVC y cómo elegir la posición de la línea de apertura en formatos lisos o impresos.",
  },
  "/productos/mangas-retractiles/": {
    title: "Mangas retráctiles para envases | Catálogo de formatos",
    description: "Compare mangas retráctiles de PVC completas y parciales para botellas o latas, versiones con perforación de apertura y formatos para agrupar varios envases.",
  },
  "/productos/maquinaria-de-aplicacion/": {
    title: "Maquinaria para termoencogibles | Aplicadoras y túneles",
    description: "Compare equipos para colocar y encoger mangas y sellos de PVC, desde pistolas industriales hasta aplicadoras de pedal, líneas automáticas y túneles de calor.",
  },
  "/productos/pelicula-en-rollo/": {
    title: "Película de PVC en rollo | Calibres y bobinas a medida",
    description: "Compare los rollos de película de PVC de 40, 50, 60 y 80 micras, las bobinas impresas para máquinas automáticas y las opciones de corte en anchos a medida.",
  },
  "/productos/pistola-calor-industrial/": {
    title: "Pistola de calor industrial | Aplicación manual de PVC",
    description: "Conozca la pistola de calor para aplicar sellos y mangas de PVC en muestras y tirajes pequeños. Revise la selección de boquilla y la técnica de aplicación.",
  },
  "/productos/preforma-aceites/": {
    title: "Preformas para aceites y vinagres | Botellas de vidrio y PET",
    description: "Consulte las preformas de PVC para botellas de aceite de oliva, aceites vegetales y vinagres, con opciones para envases de PET y presentaciones en vidrio.",
  },
  "/productos/preforma-impresa/": {
    title: "Preforma impresa de PVC | Personalización de cápsulas",
    description: "Explore las opciones de rotograbado para incorporar logotipos, cosecha y datos de la botella en una cápsula de PVC y revisar el diseño con un modelo en 3D.",
  },
  "/productos/preforma-salsas/": {
    title: "Preformas para salsas y aderezos | Frascos y botellas",
    description: "Conozca las preformas de PVC para frascos y botellas de salsas, aderezos y condimentos. Revise la selección de tapa y las condiciones de llenado en caliente.",
  },
  "/productos/preformas-y-capsulas/": {
    title: "Preformas y cápsulas de PVC | Botellas y frascos",
    description: "Compare los formatos de cápsulas y preformas de PVC para vino, licor, mezcal, salsas y aceites, así como las opciones de acabado liso e impresión personalizada.",
  },
  "/productos/refacciones-servicio/": {
    title: "Refacciones para equipos de sellado | Servicio técnico",
    description: "Consulte las refacciones de desgaste y el servicio técnico para túneles de calor, aplicadoras y pistolas, con opciones de diagnóstico remoto y mantenimiento.",
  },
  "/productos/rollo-calibre-40/": {
    title: "Rollo de PVC de 40 micras | Sellos y líneas rápidas",
    description: "Revise el uso de película termoencogible de 40 micras para fabricar sellos de garantía, sus anchos disponibles y el rendimiento por kilogramo en producción.",
  },
  "/productos/rollo-calibre-50/": {
    title: "Rollo de PVC de 50 micras | Sellos y mangas parciales",
    description: "Revise las aplicaciones de la película termoencogible de 50 micras en sellos y mangas parciales, los anchos del rollo y su compatibilidad con la maquinaria.",
  },
  "/productos/rollo-calibre-60/": {
    title: "Rollo de PVC de 60 micras | Envases irregulares",
    description: "Conozca las aplicaciones del rollo de PVC de 60 micras para envases de forma irregular y gran formato, el proceso de conversión y los equipos compatibles.",
  },
  "/productos/rollo-calibre-80/": {
    title: "PVC en rollo de 80 µm | Garrafones y envases industriales",
    description: "Consulte el uso del rollo de PVC de 80 micras para garrafones y envases industriales, los equipos de aplicación y sus diferencias con el calibre de 60 micras.",
  },
  "/productos/sello-farmaceutico/": {
    title: "Sello de PVC para frascos | Medicamentos y suplementos",
    description: "Revise los formatos de sellos de garantía de PVC para frascos de medicamentos y suplementos, cómo se aplican y qué documentación se describe en la ficha.",
  },
  "/productos/sello-garrafon-20l/": {
    title: "Sellos para garrafón de 20 litros | PET y policarbonato",
    description: "Revise los sellos de PVC para garrafones de agua de 20 litros, las diferencias entre envases de PET y policarbonato y los formatos de entrega y aplicación.",
  },
  "/productos/sello-impreso-6-tintas/": {
    title: "Sellos de PVC impresos | Rotograbado hasta seis tintas",
    description: "Personalice el sello de su envase con logotipo, código de barras o texto legal. Consulte cómo preparar el arte y revisar el color antes de imprimir sobre PVC.",
  },
  "/productos/sello-liso-color/": {
    title: "Sellos lisos de color | Película de PVC pigmentada",
    description: "Elija un sello de PVC pigmentado según el color y las medidas de su envase. Consulte los tonos disponibles, la opción Pantone bajo pedido y su aplicación.",
  },
  "/productos/sello-liso-transparente/": {
    title: "Sello liso transparente | Banda de PVC para envases",
    description: "Conozca cómo se ajusta una banda de PVC transparente al cierre del envase para evidenciar su apertura. Revise las medidas del sello y las formas de aplicación.",
  },
  "/productos/sello-perforado/": {
    title: "Sellos perforados de PVC | Apertura horizontal o vertical",
    description: "Compare la perforación horizontal y vertical en sellos de garantía de PVC y revise dónde colocar la línea de apertura al diseñar un sello con impresión.",
  },
  "/productos/sellos-de-garantia/": {
    title: "Sellos de garantía de PVC | Bandas para cierres de envases",
    description: "Explore sellos de PVC transparentes, de color, impresos y perforados, y formatos para garrafones y frascos. Compare las opciones para el cierre de su envase.",
  },
  "/productos/tunel-calor-aire/": {
    title: "Túnel de aire caliente | Aplicación de mangas y sellos",
    description: "Revise cómo funciona el túnel de aire caliente para encoger sellos y mangas de PVC, qué parámetros se ajustan y cómo se mantiene su sistema de calefacción.",
  },
  "/productos/tunel-calor-vapor/": {
    title: "Túnel de vapor | Aplicación de película termoencogible",
    description: "Conozca cómo se distribuye el vapor alrededor del envase para encoger mangas y sellos de PVC. Revise los componentes del túnel y sus requisitos de instalación.",
  },
};

export function metaFor(path: string): PageMeta {
  const cleaned = path.split(/[?#]/, 1)[0].replace(/\/+$/, "");
  const key = cleaned === "/404" || cleaned === "/404.html" ? "/404.html" : cleaned + "/";
  const meta = metas[key];
  if (!meta) throw new Error(`Faltan metadatos para ${path}`);
  return meta;
}
