document.addEventListener("DOMContentLoaded", function (){
    const contenedor = document.getElementById("contenedor");
    const btnmodificar = document.getElementById("btnmodificar")
    btnmodificar.addEventListener("click", function(){
        const parrafo = contenedor.childNodes[1]
        const strong = parrafo.childNodes[1]
        strong.textContent = "comentario"
    })
})