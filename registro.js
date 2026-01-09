
let nombre = ""; //La idea de esto es que se guarde en "global" segun javascript
let edad = 0;
let cursos = 0;
let mostrar = "";
function registrarUsuario() {
    nombre = prompt("Ingrese su nombre \n");

    if (nombre === "") {
        alert("Error, no puede estar vacio el nombre");

    }
    edad = prompt("Cuantos años tenes");
    let validarEdad = Number(edad);

    if (Number(edad) < 0) {
        console.log("Edad invalidad");

    };

    let cursos = prompt("Ingrese la cantidad de cursos")
    let validarCurso = Number(cursos)

    if(Number(cursos) < 0){
        alert("Ingrese bien los cursos")
    }

    if(Number(edad)>17){
        mostrar = ["Hola " + nombre + " tienes " + edad + " años(Eres mayor de edad) y estas en " + cursos + " cursos"]

    }else if(Number(edad)<18 && Number(edad) >0){
        mostrar = ["Hola " + nombre + " tienes " + edad + " años(Eres menor de edad) y estas en " + cursos + " cursos"]

    }

     
}



function mostrarInformacion() {
    alert(mostrar)
}

function evaluarNota() {

    let nota1 = prompt("Ingrese su primera nota");
    let validarNota1 = Number(nota1);

    let nota2 = prompt("Ingrese su segunda nota");
    let validarNota2 = Number(nota2);

    let nota3 = prompt("Ingrese su tercera nota");
    let validarNota3 = Number(nota3);


    let promedio = (Number(nota1) + Number(nota2) + Number(nota3)) / 3;

    if (promedio < 3) {
        alert("Reprobo")
    } else if (promedio >= 3 && promedio < 4.5) {
        alert("Aprobo")
    } else if (promedio >= 4.5) {
        alert("Aprobo con excelencia!")
    } else {
        alert("Ocurrio un error, lo siento :(")
    }
}








do {
    option = prompt("1. Registrar \n 2.Mostrar \n 3.Evaluar \n 4.Salir ")

    switch (option) {
        case "1":
            registrarUsuario();
            continue;
        case "2":
            mostrarInformacion();
            continue;
        case "3":
            evaluarNota();
            continue;

        case "4":
            alert("Gracias por confiar en este promp, bye bye ");
            break;

        default:
            alert("Ingrese una opcion vaida");
            continue;
    }


} while (option != 4);