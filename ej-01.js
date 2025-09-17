// Ejercicio 1: While
// Crea un programa que solicite al usuario ingresar números 
// continuamente hasta que el usuario ingrese un número negativo. 
// Luego, imprime la suma de todos los números ingresados.

let num = 1;
let suma = 0;

while (num > 0) {
    num = parseInt(prompt("Ingrese un número"));
    suma= suma + num;
}

console.log(suma);