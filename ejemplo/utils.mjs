import fs from 'fs';

// Clase para representar un Superhéroe
class Superheroe {
  constructor(id, nombreSuperheroe, nombreReal, nombreSociedad, edad, planetaOrigen, debilidad, poder, habilidadEspecial, aliado, enemigo) {
    this.id = id;
    this.nombreSuperheroe = nombreSuperheroe;
    this.nombreReal = nombreReal;
    this.nombreSociedad = nombreSociedad;
    this.edad = edad;
    this.planetaOrigen = planetaOrigen;
    this.debilidad = debilidad;
    this.poder = poder;
    this.habilidadEspecial = habilidadEspecial;
    this.aliado = aliado;
    this.enemigo = enemigo;
  }
}

// Función para leer y ordenar los superhéroes
export function leerSuperheroes(ruta) {
  const datos = fs.readFileSync(ruta, 'utf8');
  const superheroesArray = JSON.parse(datos);
  
  const superheroes = superheroesArray.map(hero => 
    new Superheroe(hero.id, hero.nombreSuperheroe, hero.nombreReal, hero.nombreSociedad, hero.edad, hero.planetaOrigen, hero.debilidad, hero.poder, hero.habilidadEspecial, hero.aliado, hero.enemigo)
  );

  superheroes.sort((a, b) => a.nombreSuperheroe.localeCompare(b.nombreSuperheroe));
  return superheroes;
}

// Función para agregar nuevos superhéroes
export function agregarSuperheroes(rutaOriginal, rutaNuevos) {
  const datosOriginales = fs.readFileSync(rutaOriginal, 'utf8');
  const datosNuevos = fs.readFileSync(rutaNuevos, 'utf8');

  const superheroesOriginales = JSON.parse(datosOriginales);
  const nuevosSuperheroes = JSON.parse(datosNuevos);

  const instanciasNuevos = nuevosSuperheroes.map(hero => 
    new Superheroe(hero.id, hero.nombreSuperheroe, hero.nombreReal, hero.nombreSociedad, hero.edad, hero.planetaOrigen, hero.debilidad, hero.poder, hero.habilidadEspecial, hero.aliado, hero.enemigo)
  );

  const listaActualizada = [...superheroesOriginales, ...instanciasNuevos];
  fs.writeFileSync(rutaOriginal, JSON.stringify(listaActualizada, null, 2), 'utf8');
  console.log('Lista de superhéroes actualizada con éxito.');
}import fs from 'fs';

export class Superheroe {
  constructor(id, nombreSuperheroe, nombreReal, nombreSociedad, edad, planetaOrigen, debilidad, poder, habilidadEspecial, aliado, enemigo) {
    this.id = id;
    this.nombreSuperheroe = nombreSuperheroe;
    this.nombreReal = nombreReal;
    this.nombreSociedad = nombreSociedad;
    this.edad = edad;
    this.planetaOrigen = planetaOrigen;
    this.debilidad = debilidad;
    this.poder = poder;
    this.habilidadEspecial = habilidadEspecial;
    this.aliado = aliado;
    this.enemigo = enemigo;
  }
}

export function leerSuperheroes(ruta) {
  const datos = fs.readFileSync(ruta, 'utf8');
  const superheroesArray = JSON.parse(datos);
  return superheroesArray
    .map(h => new Superheroe(h.id, h.nombreSuperheroe, h.nombreReal, h.nombreSociedad, h.edad, h.planetaOrigen, h.debilidad, h.poder, h.habilidadEspecial, h.aliado, h.enemigo))
    .sort((a, b) => a.nombreSuperheroe.localeCompare(b.nombreSuperheroe));
}

export function agregarSuperheroes(rutaOriginal, rutaNuevos) {
  const originales = JSON.parse(fs.readFileSync(rutaOriginal, 'utf8'));
  const nuevos = JSON.parse(fs.readFileSync(rutaNuevos, 'utf8'));
  
  const listaActualizada = [...originales, ...nuevos];
  fs.writeFileSync(rutaOriginal, JSON.stringify(listaActualizada, null, 2));
}