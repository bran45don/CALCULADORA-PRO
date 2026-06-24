document.addEventListener("keydown", (e)=>{


    const tecla = e.key;



    // números

    if(
        tecla >= "0" &&
        tecla <= "9" ||
        tecla === "."
    ){

        document
        .querySelector(`[data-numero="${tecla}"]`)
        ?.click();

    }





    // operaciones

    if(
        tecla === "+" ||
        tecla === "-" ||
        tecla === "*" ||
        tecla === "/"
    ){

        document
        .querySelector(`[data-operador="${tecla}"]`)
        ?.click();

    }






    // Enter calcula

    if(tecla === "Enter"){


        document
        .querySelector('[data-accion="calcular"]')
        ?.click();


    }







    // Escape limpia


    if(tecla === "Escape"){


        document
        .querySelector('[data-accion="limpiar"]')
        ?.click();


    }







    // borrar


    if(tecla === "Backspace"){


        document
        .querySelector('[data-accion="borrar"]')
        ?.click();


    }



});