/**
 * REDUCE
 * -------
 * Acumula un resultado.
 *
 * Puede devolver números, strings,
 * objetos, arrays, etc.
 */

const numeros = [1, 2, 3, 4];

const suma = numeros.reduce(
    (acumulador, numero) => acumulador + numero,
    0
);

console.log(suma);

/*
10
*/