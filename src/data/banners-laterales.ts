// Banners de la barra lateral. Cada uno lleva a una página propia del sitio;
// el titular y el apoyo salen de lo que esa página ya dice.
export interface BannerLateral {
  id: string;
  titular: string;
  apoyo: string;
  /** Palabra clave de la página de destino. */
  ancla: string;
  href: string;
  alt: string;
  /** Se comparan con la dirección de la página: primero el producto, después la ocasión. */
  producto?: RegExp;
  ocasion?: RegExp;
}

export const BANNERS: BannerLateral[] = [
  { id: 'garrafon', titular: 'El garrafón, bien sellado', apoyo: 'Sellos de PVC para garrafones de 20 litros.', ancla: 'Sellos para garrafón', href: '/productos/sello-garrafon-20l/', alt: 'Garrafón azul de agua con banda en tapa y cuello', producto: /(?:^|-)(?:industrias)/ },
  { id: 'color', titular: 'Un color para cada producto', apoyo: 'Elija el tono. Hay Pantone bajo pedido.', ancla: 'Sellos de color', href: '/productos/sello-liso-color/', alt: 'Tres botellas con sellos rojo, azul y dorado en tapa y cuello', producto: /(?:^|-)(?:personalizados)/ },
  { id: 'pelicula', titular: 'El rollo, al ancho exacto', apoyo: 'Película de 40, 50, 60 y 80 micras.', ancla: 'Película de PVC en rollo', href: '/productos/pelicula-en-rollo/', alt: 'Rollo grande de película transparente en una planta', producto: /(?:^|-)(?:calcular|calibre|seleccion)/ },
  { id: 'tunel', titular: 'Calor parejo en cada botella', apoyo: 'El vapor rodea el envase y encoge la manga.', ancla: 'Túnel de calor por vapor', href: '/productos/tunel-calor-vapor/', alt: 'Botellas con manga de color entran a un túnel de vapor', producto: /(?:^|-)(?:tunel|escala)/ },
  { id: 'farmaceutico', titular: 'Banda a la medida del frasco', apoyo: 'Bandas para frascos de 20 a 80 mm.', ancla: 'Sellos farmacéuticos', href: '/productos/sello-farmaceutico/', alt: 'Tres frascos ámbar con tapa blanca y banda transparente', producto: /(?:^|-)(?:cofepris|certificaciones)/ },
  { id: 'manga', titular: 'Su marca en todo el envase', apoyo: 'Mangas de cuerpo completo o parciales.', ancla: 'Mangas retráctiles', href: '/productos/mangas-retractiles/', alt: 'Botella de salsa con manga impresa de cuerpo completo', producto: /(?:^|-)(?:manga|etiqueta)/ },
  { id: 'impreso', titular: 'Su diseño en seis tintas', apoyo: 'Logotipo, código de barras o texto legal.', ancla: 'Sellos impresos', href: '/productos/sello-impreso-6-tintas/', alt: 'Rollo de película impresa en azul, blanco y naranja', producto: /(?:^|-)(?:rotograbado)/ },
];

const limpia = (ruta: string) => ruta.replace(/#.*$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/';

/** Primero por producto y después por ocasión; si ninguno coincide, reparte según la dirección. Nunca enlaza a la página actual. */
export function elegirBanner(ruta: string, excluir: string[] = []): BannerLateral | undefined {
  const actual = limpia(ruta);
  const fuera = new Set([actual, ...excluir.map(limpia)]);
  const libres = BANNERS.filter((b) => !fuera.has(limpia(b.href)));
  const slug = actual.split('/').pop() ?? '';
  const suma = [...actual].reduce((t, c) => t + c.charCodeAt(0), 0);
  // Entre varios productos gana el que se nombra antes en la dirección.
  const nombrado = libres
    .map((b) => ({ b, en: b.producto ? slug.search(b.producto) : -1 }))
    .filter((x) => x.en >= 0)
    .sort((x, y) => x.en - y.en)[0]?.b;
  return nombrado ?? libres.find((b) => b.ocasion?.test(slug)) ?? libres[suma % libres.length];
}
