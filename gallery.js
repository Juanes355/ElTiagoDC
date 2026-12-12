
document.addEventListener("DOMContentLoaded", function () {

    const imagenes = document.querySelectorAll(".galeria img");

    imagenes.forEach(function (imagen) {

        const texto = document.createElement("div");

        texto.textContent = imagen.alt;
        texto.classList.add("texto-imagen");

        texto.style.display = "none";

        imagen.insertAdjacentElement("afterend", texto);

        imagen.addEventListener("mouseenter", function () {
            imagen.style.display = "none";
            texto.style.display = "flex";
        });

        imagen.parentElement.addEventListener("mouseleave", function () {
            imagen.style.display = "inline";
            texto.style.display = "none";
        });

    });

});
