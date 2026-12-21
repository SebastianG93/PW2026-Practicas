const tituloFormulario = document.querySelector("#inscripcion h2");
tituloFormulario.textContent = "Inscripción a talleres culturales";

const camposFormulario = document.querySelectorAll(
    "#inscripcion .formulario input, #inscripcion .formulario select, #inscripcion .formulario textarea"
);
console.log("Cantidad de campos encontrados:", camposFormulario.length);

camposFormulario.forEach((campo) => {
    campo.classList.add("campo-resaltado");
});

const informacionInscripcion = document.createElement("section");
informacionInscripcion.textContent =
    "Al completar este formulario, manifestás tu interés en participar. El equipo del centro se comunicará para confirmar disponibilidad.";
informacionInscripcion.classList.add("informacion-inscripcion");
document.querySelector("#inscripcion").appendChild(informacionInscripcion);

document.querySelector("#nombre").setAttribute(
    "placeholder",
    "Escribí tu nombre y apellido"
);

document
    .querySelector("#apartado-condiciones")
    .classList.add("condiciones-destacadas");