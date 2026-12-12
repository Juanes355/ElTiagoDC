document.addEventListener("DOMContentLoaded", function () {

    const imagenes = document.querySelectorAll(".galeria img");

    imagenes.forEach(function (imagen) {

        const texto = document.createElement("div");

        texto.textContent = imagen.alt;
        texto.classList.add("texto-imagen");

        texto.style.display = "none";

        // Guardar las dimensiones originales
        texto.style.width = getComputedStyle(imagen).width;
        texto.style.height = getComputedStyle(imagen).height;

        imagen.insertAdjacentElement("afterend", texto);

        imagen.addEventListener("mouseenter", function () {
            imagen.style.display = "none";
            texto.style.display = "flex";
        });

        texto.addEventListener("mouseleave", function () {
            texto.style.display = "none";
            imagen.style.display = "inline";
        });

    });

});
