
alert("Hola buenos días, bienvenido a mi página web");

let nombre = prompt("¿Cuál es tu nombre?");
let apellido = prompt("¿Cuál es tu apellido?");
let anoNacimiento = Number(prompt("¿Cuál es tu año de nacimiento?"));
let edad = 2026 - anoNacimiento;
let mensajeFinal = "Hola " + nombre + " " + apellido + " tu edad es " + edad;

console.log(nombre);
console.log(apellido);  
console.log(anoNacimiento);
console.log(typeof edad);

alert(mensajeFinal);