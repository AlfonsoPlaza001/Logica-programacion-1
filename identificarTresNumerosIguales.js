/*
------------------------------------------------------------------------    
PROGRAMA: Identifica si tres números son iguales                       

    Funciones principales:                                             
                                                                       
    1. Solicitar tres números al usuario, determinar cuál es           
    el mayor, el número del centro y el menor.                        

    2. Identificar si los tres números son iguales.                    

    3. Mostar el resultado en la consola o en DOM.                    
------------------------------------------------------------------------
*/

const prompt = require("prompt-sync")();

// Funcion para identificar los numeros ingresados por el usuario 
function identificarNumeros(numero1, numero2, numero3) {
    let numeros = [numero1, numero2, numero3]; // Creamos un arreglo con los tres números.
    numeros.sort((a, b) => b - a); //Ordenamos los números de mayor a menor. con la función sort() normalmente ordena como texto

    // Obtenemos cada posición después de ordenar.
    let mayor = numeros[0];
    let centro = numeros[1];
    let menor = numeros[2];

    // Verificamos si los tres números son iguales.
    let iguales = numero1 === numero2 && numero2 === numero3;

    // Retornar los resultados
    return {
        mayor: mayor,
        centro: centro,
        menor: menor,
        iguales: iguales
    };
}


//MAIN


let numero1 = Number(prompt("Ingresa el primer número: ")); // Solicitar primer numero.

let numero2 = Number(prompt("Ingresa el segundo número: ")); // Solicitar segundo numero.

let numero3 = Number(prompt("Ingresa el tercer número: ")); // Solicitar tercer numero.


// Validar que los tres valores sean números. Con Number.isNaN() 
if (
    Number.isNaN(numero1) ||
    Number.isNaN(numero2) ||
    Number.isNaN(numero3)
) {

    console.log("Error: debes ingresar solamente números.");

} else {

  //Funcion que analiza los tres numeros
    let resultado = identificarNumeros(numero1, numero2, numero3);

    // Mostramos los números de mayor a menor.
    console.log("Mayor a menor:");
    console.log(
        resultado.mayor,
        resultado.centro,
        resultado.menor
    );


    // Mostramos los números de menor a mayor.
    console.log("Menor a mayor:");
    console.log(
        resultado.menor,
        resultado.centro,
        resultado.mayor
    );


    console.log("Número mayor:", resultado.mayor); // Mostramos cuál es el número mayor.

    console.log("Número del centro:", resultado.centro); // Mostramos cuál es el número del centro.

    console.log("Número menor:", resultado.menor); // Mostramos cuál es el número menor.


    // Verificamos si los tres números son iguales.
    if (resultado.iguales) {

        console.log("Los tres números son iguales.");

    } else {

        console.log("Los tres números no son iguales.");
    }
}

// Exportamos la función para poder utilizarla desde el archivo de pruebas.
module.exports = {
    identificarNumeros
};