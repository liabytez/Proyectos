/**
 * Contar repeticiones
 */

const letras = ["a", "b", "a", "c", "b", "a"];

const conteo = letras.reduce((acc, letra) => {
    acc[letra] = (acc[letra] || 0) + 1;
    return acc;
}, {});

console.log(conteo);

/*
{
  a: 3,
  b: 2,
  c: 1
}
*/