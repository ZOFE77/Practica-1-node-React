const calc = require('./calc');

// process.argv contiene los argumentos de la terminal
const [,, operacion, num1, num2] = process.argv;

if (!operacion || !num1 || !num2) {
  console.log('Uso: node cli.js <operacion> <num1> <num2>');
  console.log('Ejemplo: node cli.js sumar 5 3');
  process.exit(1);
}

const a = Number(num1);
const b = Number(num2);

let resultado;

switch (operacion) {
  case 'sumar':
    resultado = calc.sumar(a, b);
    break;
  case 'restar':
    resultado = calc.restar(a, b);
    break;
  case 'multiplicar':
    resultado = calc.multiplicar(a, b);
    break;
  case 'dividir':
    resultado = calc.dividir(a, b);
    break;
  default:
    console.log('Operación no reconocida. Usa: sumar, restar, multiplicar, dividir');
    process.exit(1);
}

console.log(`Resultado: ${resultado}`);