/**
 * FILTER
 * -------
 * Recorre un array y devuelve uno nuevo
 * con los elementos que cumplan una condición.
 *
 * No modifica el array original.
 */

const numeros = [1, 2, 3, 4, 5, 6];

const pares = numeros.filter(numero => numero % 2 === 0);

console.log("Original:", numeros);
console.log("Pares:", pares);

/*
Salida:
Original: [1, 2, 3, 4, 5, 6]
Pares: [2, 4, 6]
*/