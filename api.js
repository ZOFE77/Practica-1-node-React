const express = require('express');
const app = express();

app.use(express.json()); // Permite recibir JSON en las peticiones

// Datos de ejemplo en memoria
let tareas = [
  { id: 1, texto: 'Aprender Node.js' },
  { id: 2, texto: 'Practicar Express' }
];

// Obtener todas las tareas
app.get('/tareas', (req, res) => {
  res.json(tareas);
});

// Agregar una nueva tarea
app.post('/tareas', (req, res) => {
  const nueva = { id: Date.now(), texto: req.body.texto };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

// Eliminar una tarea por id
app.delete('/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  tareas = tareas.filter(t => t.id !== id);
  res.status(204).end();
});

// Iniciar el servidor
app.listen(3000, () => {
  console.log('API escuchando en http://localhost:3000');
});