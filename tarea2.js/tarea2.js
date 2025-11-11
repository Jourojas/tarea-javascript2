//Operadores OR (||) y AND (&&)
//Ejercicio 1
let tieneLicencia = true;
let tieneAuto = false;

if (tieneLicencia && tieneAuto) {
  console.log("Puede conducir");
} else {
  console.log("No puedes conducir");
}

//Ejercicio 2
let esEstudiante = true;
let tieneCarnet = true;
let descuento = esEstudiante && tieneCarnet;

console.log("¿Tiene descuento?:", descuento);

//Ejercicio 3
let llueve = true;
let tengoSombrilla = false;

if (llueve && !tengoSombrilla) {
  console.log("Te mojarás");
} else if (llueve && tengoSombrilla) {
  console.log("Estás protegido");
} else {
  console.log("No está lloviendo");
}

//Ciclos for clásico y while
//Ejercicio 1
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
//Ejercicio 2
let i = 10;
while (i >= 1) {
  console.log(i);
  i--;
}
//Ejercicio 3
let numero = 5; 
for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}
//Vectores (Arreglos)
//Ejercicio 1
let colores = ["rojo", "azul", "verde", "amarillo", "morado"];

for (let i = 0; i < colores.length; i++) {
  console.log("Color favorito:", colores[i]);
}
//Ejercicio 2
let numeros = [5, 10, 15];
let suma = 0;

for (let i = 0; i < numeros.length; i++) {
  suma += numeros[i];
}

console.log("La suma total es:", suma);

//Funcions
//Ejercicio 1
function saludar(nombre) {
  console.log(`Hola, ${nombre}!`);
}

saludar("Joel");
saludar("Joshua");

//Ejercicio 2
function esPar(numero) {
  return numero % 2 === 0;
}

console.log(esPar(4));  
console.log(esPar(7));  
console.log(esPar(10)); 
//Ejercicio 3
function areaRectangulo(base, altura) {
  return base * altura;
}

console.log("Área:", areaRectangulo(5, 10));
console.log("Área:", areaRectangulo(8, 3));

//Objetos
//Ejercicio 1
let libro = {
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  año: 1967
};

console.log(`El libro "${libro.titulo}" fue escrito por ${libro.autor} en el año ${libro.año}.`);

//Ejercicio 2
let auto = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2022,
  encendido: true
};

if (auto.encendido) {
  console.log(`El auto ${auto.marca} ${auto.modelo} está encendido.`);
} else {
  console.log(`El auto ${auto.marca} ${auto.modelo} está apagado.`);
}
// Ej 3
let usuario = {
  nombre: "Ana",
  edad: 25,
  ciudad: "Madrid"
};

usuario.correo = "ana@mail.com";

console.log(usuario);
