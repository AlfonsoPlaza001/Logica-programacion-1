// ARCHIVO DE PRUEBAS

// Importa la función que queremos probar.
const {
    identificarNumeros
} = require("./IdentificaSiTresNumerosSonIguales");


//Funcion para realizar la prueba

function probar(nombre, numero1, numero2, numero3, esperado) {

    // Ejecutamos la función con los números de prueba.
    const resultado = identificarNumeros(
        numero1,
        numero2,
        numero3
    );

    // Verificamos si el resultado es correcto.
    const correcto =
        resultado.mayor === esperado.mayor &&
        resultado.centro === esperado.centro &&
        resultado.menor === esperado.menor &&
        resultado.iguales === esperado.iguales;


    // Mostramos el resultado de la prueba.
    if (correcto) {

        console.log(" PRUEBA CORRECTA:", nombre);

    } else {

        console.log(" PRUEBA INCORRECTA:", nombre);

        console.log("Esperado:", esperado);
        console.log("Obtenido:", resultado);
    }
}

// PRUEBA 1:
// Entrada:
// 4, 4, 2
//
// Esperado:
// Mayor a menor: 4, 4, 2
// Menor a mayor: 2, 4, 4
probar(
    "4, 4, 2",
    4,
    4,
    2,
    {
        mayor: 4,
        centro: 4,
        menor: 2,
        iguales: false
    }
);

// Prueba 2:
// Entrada:
// 4, 2, 4
probar(
    "4, 2, 4",
    4,
    2,
    4,
    {
        mayor: 4,
        centro: 4,
        menor: 2,
        iguales: false
    }
);

// Prueba 3: 
// Entrada:
// 2, 4, 4
probar(
    "2, 4, 4",
    2,
    4,
    4,
    {
        mayor: 4,
        centro: 4,
        menor: 2,
        iguales: false
    }
);

// Prueba 4: Todos los números son iguales.
probar(
    "5, 5, 5",
    5,
    5,
    5,
    {
        mayor: 5,
        centro: 5,
        menor: 5,
        iguales: true
    }
);

// Prueba 5: Tres numeros diferentes.
probar(
    "10, 3, 7",
    10,
    3,
    7,
    {
        mayor: 10,
        centro: 7,
        menor: 3,
        iguales: false
    }
);

// Prueba 6: Numeros negativos.
probar(
    "-2, -8, -5",
    -2,
    -8,
    -5,
    {
        mayor: -2,
        centro: -5,
        menor: -8,
        iguales: false
    }
);