const pantallaOperacion = document.getElementById("operacion");
const pantallaResultado = document.getElementById("resultado");

let operacionActual = "";
let resultadoActual = "0";


function actualizarPantalla(){

    pantallaOperacion.textContent = operacionActual;
    pantallaResultado.textContent = resultadoActual;

}



document.querySelectorAll("[data-numero]")
.forEach(boton=>{

    boton.addEventListener("click",()=>{


        const valor = boton.dataset.numero;


        if(valor === "." && operacionActual.includes(".")){
            return;
        }


        operacionActual += valor;


        actualizarPantalla();


    });

});





document.querySelectorAll("[data-operador]")
.forEach(boton=>{


    boton.addEventListener("click",()=>{


        operacionActual += boton.dataset.operador;


        actualizarPantalla();


    });


});





document.querySelector('[data-accion="limpiar"]')
.addEventListener("click",()=>{


    operacionActual="";
    resultadoActual="0";

    actualizarPantalla();


});





document.querySelector('[data-accion="borrar"]')
.addEventListener("click",()=>{


    operacionActual =
    operacionActual.slice(0,-1);


    actualizarPantalla();


});






document.querySelector('[data-accion="calcular"]')
.addEventListener("click",()=>{


    try{


        resultadoActual =
        eval(operacionActual);

        guardarHistorial(
operacionActual + " = " + resultadoActual
);


        pantallaResultado.textContent =
        resultadoActual;



    }catch{


        resultadoActual="Error";


    }


    actualizarPantalla();


});

// =========================
// FUNCIONES AVANZADAS
// =========================


let memoria = 0;



// RAÍZ √

document
.querySelector('[data-funcion="raiz"]')
.addEventListener("click",()=>{


    if(operacionActual){

        resultadoActual =
        Math.sqrt(
        Number(operacionActual)
        );


        actualizarPantalla();

    }


});





// POTENCIA x²

document
.querySelector('[data-funcion="potencia"]')
.addEventListener("click",()=>{


    if(operacionActual){


        resultadoActual =
        Math.pow(
        Number(operacionActual),
        2
        );


        actualizarPantalla();


    }


});






// PARÉNTESIS

document
.querySelector('[data-funcion="parentesis"]')
.addEventListener("click",()=>{


    if(
    !operacionActual.includes("(")
    ){

        operacionActual += "(";

    }else{

        operacionActual += ")";

    }


    actualizarPantalla();


});







// MEMORIA M+

document
.querySelector('[data-accion="memoria-sumar"]')
.addEventListener("click",()=>{


    memoria += Number(resultadoActual);


});







// MEMORIA M-

document
.querySelector('[data-accion="memoria-restar"]')
.addEventListener("click",()=>{


    memoria -= Number(resultadoActual);


});








// MEMORIA MR

document
.querySelector('[data-accion="memoria-recuperar"]')
.addEventListener("click",()=>{


    operacionActual += memoria;


    actualizarPantalla();


});







// MEMORIA MC

document
.querySelector('[data-accion="memoria-limpiar"]')
.addEventListener("click",()=>{


    memoria = 0;


});

// COPIAR RESULTADO


document
.querySelector('[data-accion="copiar"]')
.addEventListener("click",()=>{


    navigator.clipboard.writeText(resultadoActual);


});