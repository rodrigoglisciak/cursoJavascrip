// BUCLES

for (let i = 0; i < 6; i++){
    console.log(`numero ${i}`);
    
}


let persona = 0; 

for (persona = 0; persona <= 10; persona++){

    document.getElementById("miElemento").innerHTML =  `Aqui hay ${persona} persona`; 
   
    console.log(`Aqui hay ${persona} persona`);
    
}


let  animal = 0;

while (animal < 10) {


     document.getElementById("miNumeros").innerHTML = `Hay ${animal} animales`  ; 
     animal++;

    console.log(`Hay ${animal} animales`);
    animal++;
       

    
}


persona = new Map([
    
    ['Nombre', 'rodrigo'],
    ['Edad',30],
    ['Fecha de nacimiento','6/3/1996']

])

for (const element of persona) {

    console.log(element);
    
    
}