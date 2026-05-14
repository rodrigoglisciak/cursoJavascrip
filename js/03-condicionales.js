// IF, ELSE IF, ELSES

let edad = prompt('Ingrese su edad')



if (edad == 18) {

    console.log('Es mayor de edad');
    
} else {

    console.log('Es menor de edad');
    

};

// OPERADOR TERNARIO

let dia = prompt('ingrese el dia');
let dias = 0;

switch (dia) {
    case 0:
    dias = 'Lunes';
    case 1:
    dias = 'Martes';
    case 2:
    dias = 'Miercoles';
    case 3:
    dias= 'Jueves';
    case 4:
    dias = 'Viernes';
    case 5:
    dias = 'Sabado';
    case 6:
    dias = 'Domingo';

        
    default:
     dias = 'ese es el dia correcto';
    

  
    
}

  
  document.getElementById("miElemento").innerHTML = dias;