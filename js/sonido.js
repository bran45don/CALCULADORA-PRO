const sonidoClick = new Audio("assets/sonidos/click.mp3");


function reproducirSonido(){

    sonidoClick.currentTime = 0;

    sonidoClick.play();

}



document.querySelectorAll("button")
.forEach(boton=>{


    boton.addEventListener("click",()=>{

        reproducirSonido();

    });


});