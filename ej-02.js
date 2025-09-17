// Ejercicio 2: Do While
// Escribe un programa que solicite al usuario ingresar una contraseña. 
// Si la contraseña es incorrecta, debe volver a pedirla hasta que el usuario ingrese la correcta. 
// La contraseña correcta es "1234".


let pass;

do {
    pass = prompt("Ingrese una contraseña");
} while (pass !== "1234"); {
    console.log("Es la contraseña correcta");
}

