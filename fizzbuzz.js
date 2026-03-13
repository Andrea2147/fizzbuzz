// Nombre: Andrea
// Ejercicio: FizzBuzz
// Lenguaje: JavaScript
/**
 * Función: fizzBuzz
 * ------------------
 * Recibe un número entero como parámetro y devuelve un arreglo
 * con los números desde 1 hasta el número dado.
 * 
 * Reglas:
 * - Si el número es divisible por 3 → "Fizz"
 * - Si el número es divisible por 5 → "Buzz"
 * - Si es divisible por 3 y 5 → "FizzBuzz"
 * - Si no cumple ninguna condición → se agrega el número
 */

function fizzBuzz(numero) {

  // Arreglo donde guardaremos los resultados
  const resultado = [];

  // Recorremos los números desde 1 hasta el número recibido
  for (let i = 1; i <= numero; i++) {

    // Si el número es divisible por 3 y 5
    if (i % 3 === 0 && i % 5 === 0) {
      resultado.push("FizzBuzz");

    // Si el número es divisible solo por 3
    } else if (i % 3 === 0) {
      resultado.push("Fizz");

    // Si el número es divisible solo por 5
    } else if (i % 5 === 0) {
      resultado.push("Buzz");

    // Si no es divisible por ninguno
    } else {
      resultado.push(i);
    }
  }

  // Devolvemos el arreglo con los resultados
  return resultado;
}


// Ejemplo de uso de la función
const resultadoFinal = fizzBuzz(15);

// Mostramos el resultado en la consola
console.log(resultadoFinal);
