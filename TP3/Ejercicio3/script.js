const peliculas = document.querySelectorAll(
    "#cartelera tbody th[scope='row']"
);

console.log("Cantidad de películas:", peliculas.length);

peliculas.forEach((pelicula) => {
    console.log("Película:", pelicula.textContent.trim());
    pelicula.classList.add("pelicula-destacada");
});

if (peliculas.length > 0) {
    peliculas[0].textContent = "Avatar: El sentido del agua (3D)";
}