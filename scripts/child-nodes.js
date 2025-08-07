document.addEventListener("DOMContentLoaded", function(){
    const lista = document.getElementById("listatareas")
    const btn = document.getElementById("btnvertareas")
    const resultado = document.getElementById("resultadotareas")

    btn.addEventListener("click", function(){
        resultado.innerHTML = ""
        lista.childNodes.forEach((nodo, i) => {
            let tiponodo = nodo.nodeType === 1 ? "ElementoHTML" : "Texto"
            resultado.innerHTML += "Nodo "+ i +" : " + nodo.nodeName + "-" + tiponodo + "<br>"
        })
    })

})