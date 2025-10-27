let lista=[1,2,3,4,5,6,7]
//interraciones basicas 

//primer elemento
console.log(lista[0])

//ultimo elemento 
console.log(lista[lista.length-1])
//añadir elemento
lista.unshift(0)
console.log(lista)
//eliminar el primer elemento  
lista.shift()
console.log(lista)
//añadir elemento al final 
lista.push(8)
console.log(lista)
//eliminar el ultimo elemento 
lista.pop()
console.log(lista)

// recorrido y cosas raras

//concatenar
console.log(lista.concat(lista))

//busqueda de elemento (ojo  con eso que será util)
console.log(lista.includes(9))

 // obtener el indice de un elemto

 console.log(lista.indexOf(5))

//remplazar elemento por indice
lista[0]=-1
console.log(lista)
lista[0]=0

//suma los elementos de un arrays

const suma = (ejemplo) => {
  return ejemplo.reduce((acc, num) => acc + num, 0);
};
console.log(suma(lista))

//funcion callback 
//(argumento)=>{programa que hace cosas con ese argumento}

const todosSonMayores = (numeros, valorLimite) => {
//  true solo si todos cumplen la condicion ojo 
  return numeros.every((numero) => numero > valorLimite);
}


//  Multiplicar pasando dos argumentos cb
const multiplicarrValor = (numeros, valor) => {
  return numeros.map((numero) => numero * valor);
}

//  Duplicar
const crearDobleArray = (numeros) => {
  return numeros.map((numero) => numero * 2);
}

//  Mayusculas
const nombresAMayusculas = (nombres) => {
  return nombres.map((nombre) => nombre.toUpperCase());
}