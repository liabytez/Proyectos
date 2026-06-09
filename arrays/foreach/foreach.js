/**
 * FOREACH
 * --------
 * Ejecuta una función
 * para cada elemento.
 *
 * NO devuelve nada.
 */

const nombres = [
    "Ana",
    "Luis",
    "Marta"
];

nombres.forEach((nombre, indice) => {
    console.log(
        `${indice + 1}. ${nombre}`
    );
});