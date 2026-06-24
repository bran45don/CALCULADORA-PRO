const botonTema = document.querySelector(".tema");


const temaGuardado = localStorage.getItem("tema");


if(temaGuardado === "claro"){

    document.body.classList.add("claro");

}



botonTema.addEventListener("click",()=>{


    document.body.classList.toggle("claro");


    if(document.body.classList.contains("claro")){

        localStorage.setItem("tema","claro");

    }else{

        localStorage.setItem("tema","oscuro");

    }


});