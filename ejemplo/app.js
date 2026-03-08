import express from 'express';
import { leerSuperheroes } from './utils.mjs';

const app = express();
const PORT = 3000;

app.get('/superheroes', (req, res) => {
  const lista = leerSuperheroes('./data/superheroes.txt');
  res.json(lista);
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
