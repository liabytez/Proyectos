/**
 * SORT
 * -----
 * Ordena el array.
 *
 * OJO:
 * Modifica el array original.
 */

const numeros = [10, 1, 21, 2];

numeros.sort((a, b) => a - b);

console.log(numeros);

/*
[1, 2, 10, 21]
*/