const http = require('http'); // Importa el módulo 'http' de Node.js
const calc = require ('./calc'); // Importa el módulo 'calc.js'

// Crea el servidor
const server = http.createServer((req, res) => {
  // Configura la cabecera de la respuesta (tipo de contenido: texto plano y UTF-8)
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

    const suma = calc.sumar(4, 7);
    const resta = calc.restar(23, 9);
    const multiplicacion = calc.multiplicar(5, 8);
    const division = calc.dividir(20, 4);

  // Envía el mensaje al navegador y termina la respuesta
  res.end('Resultados de las operaciones:\n' +
          `Suma: 4 + 7 = ${suma}\n` +
          `Resta: 23 - 9 = ${resta}\n` +
          `Multiplicación: 5 * 8 = ${multiplicacion}\n` +
          `División: 20 / 4 = ${division}\n`);
});


// El servidor escucha en el puerto 3000
server.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});