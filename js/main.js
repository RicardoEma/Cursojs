
alert("Hola buenos días, bienvenido a mi página web");

let nombre = prompt("¿Cuál es tu nombre?");
console.log(nombre);
let apellido = prompt("¿Cuál es tu apellido?");
console.log(apellido);  
let anoNacimiento = Number(prompt("¿Cuál es tu año de nacimiento?"));
console.log(anoNacimiento);
let edad = 2026 - anoNacimiento;
console.log(typeof edad);
let mensajeFinal = "Hola " + nombre + " " + apellido + " tu edad es " + edad;
alert(mensajeFinal);