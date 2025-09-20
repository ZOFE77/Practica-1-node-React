const fs = require('fs'); // Importa el módulo 'fs' para trabajar con archivos

// Lee el archivo datos.json de forma asíncrona
fs.readFile('datos.json', 'utf8', (err, data) => {
  if (err) {
    console.error('Error al leer el archivo:', err); // Si hay error, lo muestra
    return;
  }
  const personas = JSON.parse(data); // Convierte el texto JSON en un array de objetos
  console.log('Personas:', personas); // Muestra las personas leídas

  // Agrega una nueva persona al array
  personas.push({ nombre: 'María', edad: 30 });

  // Escribe el array actualizado de nuevo en datos.json
  fs.writeFile('datos.json', JSON.stringify(personas, null, 2), (err) => {
    if (err) {
      console.error('Error al escribir el archivo:', err); // Si hay error al escribir, lo muestra
      return;
    }
    console.log('Archivo actualizado correctamente.'); // Mensaje de éxito
  });
});