const propios = new Set(['México', 'Ciudad', 'Iztapalapa', 'Tumipack', 'Pantone', 'WhatsApp', 'Burdeos', 'Borgoña', 'Chardonnay', 'Pinot', 'Noir']);

export function enOracion(texto: string, inicial = true) {
  const frase = texto.replace(/cápsula PVC/gi, 'cápsula de PVC').replace(/\p{L}+/gu, palabra =>
    propios.has(palabra) || (palabra === palabra.toUpperCase() && (palabra.length > 1 || palabra === 'M' || palabra === 'L'))
      ? palabra : palabra.toLocaleLowerCase('es-MX'));
  return inicial ? frase.replace(/^([¿¡]?)(\p{L})/u, (_, signo, letra) => signo + letra.toLocaleUpperCase('es-MX')) : frase;
}
