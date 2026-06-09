/**
 * FINDINDEX
 * ----------
 * Igual que find, pero devuelve
 * la posición del elemento.
 */

const numeros = [10, 20, 30];

const indice = numeros.findIndex(
    numero => numero > 15
);

console.log(indice);

/*
1
*/