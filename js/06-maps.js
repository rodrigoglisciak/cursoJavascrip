// MAPS

let miMapa = new Map();

console.log(miMapa);

persona = new Map([
    
    ['Nombre', 'rodrigo'],
    ['Edad',30],
    ['Fecha de nacimiento','6/3/1996']

])

document.getElementById("miElemento").innerHTML = persona; 
console.log(persona);

// METODOS CUMONUES 

// set

persona.set(' Email','rodrigo._96@hotmail.com')

console.log(persona.get('Edad'));

persona.delete('Edad')