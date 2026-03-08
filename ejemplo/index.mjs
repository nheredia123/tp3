import { leerSuperheroes, agregarSuperheroes } from './utils.mjs';

const pathOrig = './data/superheroes.txt';
const pathNuevos = './data/agregarSuperheroes.txt';

// Ejecución
agregarSuperheroes(pathOrig, pathNuevos);
const lista = leerSuperheroes(pathOrig);
console.table(lista);
