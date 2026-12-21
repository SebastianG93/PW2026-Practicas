const imagenPrincipal = document.querySelector("#informacion img");

console.log("Atributo src:", imagenPrincipal.getAttribute("src"));
console.log("Atributo alt:", imagenPrincipal.getAttribute("alt"));

imagenPrincipal.setAttribute("src", "./Locro.jpeg");
imagenPrincipal.setAttribute("alt", "Locro argentino tradicional servido caliente");
imagenPrincipal.setAttribute("style", "border-color: #c99b50;");

const recomendaciones = document.querySelector("#consejos ul");
recomendaciones.innerHTML = `
    <li>Servir el locro bien caliente en platos hondos.</li>
    <li>Preparar la salsa picante aparte para que cada persona la agregue a gusto.</li>
    <li>Si se cocina con anticipación, refrigerarlo y recalentarlo a fuego bajo.</li>
`;

const listaIngredientes = document.querySelector("#ingredientes ul");
listaIngredientes.classList.add("lista-ingredientes-destacada");