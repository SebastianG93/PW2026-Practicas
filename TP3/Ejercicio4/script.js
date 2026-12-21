const informacionProducto = document.querySelector("#informacion");

const aviso = document.createElement("p");
aviso.textContent = "Consulta la disponibilidad en tu tienda de bicicletas más cercana.";
aviso.classList.add("aviso-disponibilidad");
informacionProducto.appendChild(aviso);

document.querySelector("#inicio figcaption").remove();