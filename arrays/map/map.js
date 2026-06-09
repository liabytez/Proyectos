/**
 * MAP
 * ----
 * Transforma cada elemento del array.
 *
 * Siempre devuelve un array del mismo tamaño.
 */

const precios = [10, 20, 30];

const conIVA = precios.map(precio => precio * 1.21);

console.log(conIVA);

/*
[12.1, 24.2, 36.3]
*/