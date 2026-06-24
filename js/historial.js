const listaHistorial = document.getElementById("listaHistorial");


let historial = JSON.parse(
    localStorage.getItem("historial")
) || [];



function mostrarHistorial(){

    listaHistorial.innerHTML="";


    historial.forEach(operacion=>{


        const li = document.createElement("li");

        li.textContent = operacion;


        listaHistorial.appendChild(li);


    });


}



function guardarHistorial(texto){


    historial.unshift(texto);


    if(historial.length > 10){

        historial.pop();

    }


    localStorage.setItem(
        "historial",
        JSON.stringify(historial)
    );


    mostrarHistorial();


}



mostrarHistorial();