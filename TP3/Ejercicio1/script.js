
// Seleccionar el titulo principal del curriculum
let titulo = document.querySelector("h1");

// Modificar el contenido del titulo
titulo.textContent = "Mi primer javaScript";

// Consultar el titulo del documento
console.log("Titulo del documento:");
console.log(document.title);

// Consultar la direccion URL del documento
console.log("Direccion URL:");
console.log(document.URL);

// Seleccionar el elemento que contiene el nombre
let nombre = document.querySelector("header h1");

// Agregar una clase CSS
nombre.classList.add("nombre-destacado");

// Modificar los estilos del titulo principal
titulo.style.color = "blue";
titulo.style.textAlign = "center";
titulo.style.fontSize = "35px";
titulo.style.backgroundColor = "lightgray";
