const titulo = document.querySelector("header h1");
titulo.textContent = "Inscripcion al Curso de Ingles Basico";

const campos = document.querySelectorAll(
    "#inscripcion input, #inscripcion select, #inscripcion textarea"
);
console.log("Cantidad de campos encontrados:", campos.length);

campos.forEach((campo) => {
    campo.classList.add("campo-formulario");
});

const informacion = document.createElement("section");
informacion.classList.add("informacion-inscripcion");

const tituloInformacion = document.createElement("h3");
tituloInformacion.textContent = "Antes de inscribirte";

const textoInformacion = document.createElement("p");
textoInformacion.textContent =
    "Completa tus datos y selecciona el curso y la modalidad que prefieras. Nos pondremos en contacto para confirmar tu inscripcion.";

informacion.appendChild(tituloInformacion);
informacion.appendChild(textoInformacion);
document.querySelector("#inscripcion").appendChild(informacion);

document.querySelector("#nombre").placeholder = "Escribe tu nombre";
document.querySelector("#condiciones-container").classList.add("condiciones-destacadas");