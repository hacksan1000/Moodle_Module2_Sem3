console.log("SISTEMA DE INTERACCION EN PROCESO");

//Capturar los datos del usuario
let name=prompt("INGRESA NOMBRE: ");
let age=prompt("INGRESA EDAD: ");

//parseo de variable age a entero
age=parseInt(age);

//condicional para mostrar error en caso de ingresar letras
if (isNaN(age)){
    console.error("Error: Ingresa la edad en numeros...");
}else if(age<18){
    alert("Hola "+(name)+" eres menor de edad, sigue aprendiendo y disfrutando del codigo");
}else{
    alert("Hola "+(name)+"eres mayor de edad, preparate para grandes oportunidades en el mundo de la programacion");
}

