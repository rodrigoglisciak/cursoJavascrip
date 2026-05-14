let miArray = ["Juan","Juana","Marcos","Lucas"];
let miNumeros =[1,2,3,4,5];

console.log(miArray);

document.getElementById("miNumeros").innerHTML = miNumeros ;

document.getElementById("miElemento").innerHTML = miArray ;

miArrayuno =[];
miArrayuno[3] ="Juan";
miArrayuno[0] ="Juana"; 
miArrayuno[1] ="Marcos";
miArrayuno[2] ="Lucas";

document.getElementById("miElemento2").innerHTML = miArrayuno ;
console.log(miArrayuno);
 

// METODOS COMUNES 

// PUSH Y POP 

miArray.push('CONTANZA');
miArray.push('CRISTINA');
miArray.pop()

console.log(miArray.length);

