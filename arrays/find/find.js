/**
 * FIND
 * -----
 * Devuelve el primer elemento
 * que cumple una condición.
 */

const usuarios = [
    { id: 1, nombre: "Ana" },
    { id: 2, nombre: "Luis" }
];

const usuario = usuarios.find(
    u => u.nombre === "Luis"
);

console.log(usuario);

/*
{
  id: 2,
  nombre: "Luis"
}
*/