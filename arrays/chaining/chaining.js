/**
 * CHAINING
 * ---------
 * Encadenar varios métodos.
 */

const pedidos = [
    {
        producto: "A",
        precio: 100,
        activo: true
    },
    {
        producto: "B",
        precio: 50,
        activo: false
    },
    {
        producto: "C",
        precio: 200,
        activo: true
    }
];

const total = pedidos
    .filter(p => p.activo)
    .map(p => p.precio)
    .reduce(
        (suma, precio) => suma + precio,
        0
    );

console.log(total);

/*
300
*/