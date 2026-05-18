function generarAleatorios(){
    let arreglo = [];
    let cantidad = document.getElementById("cantidad").value;
    cantidad = Number(cantidad);
    if (isNaN(cantidad) || cantidad < 5 || cantidad > 20){
        alert("Ingrese un número entre 5 y 20");
        return;
    }
    for (let i = 0; i < cantidad; i++) {
        console.log(i); 
        let num = generarAleatorio();
        arreglo.push(num);
    mostrarResultados(arreglo);
    }
}

function mostrarResultados(arregloNumeros) {
    let contenedor = document.getElementById("resultado");
    contenedor.innerHTML = "";
    let tabla = document.createElement("table");
    tabla.border = "1";
    let fila = document.createElement("tr");
    for (let i = 0; i < arregloNumeros.length; i++) {
        let celda = document.createElement("td");
        celda.textContent = arregloNumeros[i];
        fila.appendChild(celda);
    }
    tabla.appendChild(fila);
    contenedor.appendChild(tabla);
}