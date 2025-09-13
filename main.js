// var nombre = "Jesús";
// let apellido;
// apellido = "    Restrepo";
// console.log(apellido)
// const pi = 3.003458;
// const numero = 3;
// let casado = true; //boleano => verdadero o falso
// let numeros = [1,2,3,4,5,6,7,8,9,0]; //Este es un array

const { useCallback } = require("react");

// const producto = {id:1, nombre: "Laptop" , precio:50000,} //Esto es un objeto

// //Strings y sus metodos

// const totalNombre = nombre.length;
// console.log(totalNombre);

// const incluido = nombre.includes("p");
// const remplazado = nombre.replace("so", "sin");
// const repetido = apellido.repeat(10);
// const sinEspacios = apellido.trim() //Elimina los espacios vacios
// const sinEspaciosInicio = apellido.trimStart() //Elimina los espacios vacios
// const sinEspaciosFinal = apellido.trimEnd() //Elimina los espacios vacios
// console.log(sinEspacios);

//Numeros y operaciones matematicas 

/*let numero = 4;
let numero2 = "5";
let numero3 = 2;
let numero4 = "4";

const result = numero + numero3;
console.log(typeof(numero));
console.log(typeof(numero2));
console.log(result);
console.log(numero2);

//operadores de comparacion

//> >= , < <=, ==, ===, !=, !==;

console.log(numero > numero3); //mayor que
console.log(numero >= numero4); // mayor o igual que
console.log(numero < numero3); //menor que
console.log(numero <= numero3); //menor o igual que
console.log(numero == numero4); //compara si son iguales 
console.log(numero === numero4); //comparador estricto; compara valor y tipo de dato
console.log(numero != numero4 + "son iguales?");
console.log(numero !== numero4 + "son iguales?");

//operadores logicos

//and &&, or ||, !=
//and todas las condicionales deben ser verdaderas
//or al menos alguna debe ser verdadera

 //condicionales

let edad = 18;
let saldo = 50;
let tarjeta = true;

if (edad = 18) {
    //concatenacion o unir variables con texto
    console.log('soy mayor de edad, tengo ${edad} años y puedo salir'); //template string
    
    
} else {
    console.log('Eres menor de edad, tienes' + edad + 'años' + 'y no tengo dinero'); //concatenacion normal
    
    
}

//incrementadores y decrementadores

let numero6 = 1;
numero6++;
console.log(numero6);
numero6--;
console.log(numero6);

//Libreria MATH

numero = Math.floor(3.7)
console.log(numero);
numero = Math.ceil(3.7)
console.log(numero);

numero = Math.sqrt(36);
console.log(numero);
numero = Math.pow(3,3);
console.log(numero);
let numeroAleatorio = Math.round(Math.random()* 30);
console.log(numeroAleatorio);


//factorial de un numero

//7x6x5x4x3x2x1

//for (let i = 0; i <= array.length; i++){
//    console.log(i);
//    
//}

//bucle while
let i = 0;

while (i <= 10){
    console.log('imprimiendo la variable ${i}'); 
    i++;
    
}
//let array = [1,2,3,4,5,6,7,8,9];
//Metodos de array

//Metodos que agregan
array.push(10); //agregan al final del array
console.log(array);
array.unshift(0) //agrega un elemento al inicio del array

//metodos que eliminan
array.pop(); //Elimina al final del array
array.shift(); //Elimina del inicio del array
console.log(array);

for(let i = 0; i < 10; i++){
    let numero = 0;
    numero = Math.round(Math.random()*20);
    array.push(numero)
}

//console.log(array);

//objetos
let array = [1,2,3,4,5,6,7,8,9];
const productos = [
    {nombre: "laptop", precio: 250000, marca: "Lenovo"},
    {nombre: "Desktop", precio: 15000, marca: "Lenovo"},
    {nombre: "SmartPhone", precio: 30000, marca: "Samsung"},
    {nombre: "SmartTv", precio: 85000, marca: "LG"},
]//Este es un array de objectos

const producto = {nombre: "Celular", precio: 50000, marca: "Nokia"}
producto.precio = 70000;
producto.id = 1;
console.log(producto);

Object.seal(); //sella el objecto y solo permite modificar las propiedades
producto.marca = "Apple";
Object.freeze(producto); //No permite modificarlo
producto.color = "Red";

console.log(producto);

//Funciones 

//hay dos formas de declarara funciones en JavaScript

//Funciones declaradas y funciones expresion

saludo();
//console.log(nombre); variable no definida 
//funcion declarada

function saludo(){
console.log('Hola Mundo');
}*/


// TALLER.
//Operaciones matematicas 1.

/*const numero1 = parseInt(prompt('ingrese el primer numero:') );
const numero2 = parseInt(prompt('ingrese el segundo numero:') );

let resultado;

if (numero1 === numero2){
    resultado = numero1 * numero2;
    
} else if(numero1 > numero2){
    resultado = numero1 - numero2;
}else{
    resultado =numero1 + numero2;
}

console.log("el resultado es:" + resultado);
alert("el resultado escape:" + resultado);
*/

//ejercicio 2

/*let numero1 = parseInt(prompt("Ingresa el primer número:"));
let numero2 = parseInt(prompt("Ingresa el segundo número:"));
let numero3 = parseInt(prompt("Ingresa el tercer número:"));

let mayor;
let posicion;

if (numero1 >= numero2 && numero1 >= numero3){
    mayor = numero1;
    posicion = ("primer numero");
}else if (numero2 >= numero1 && numero2 >= numero3){
    mayor = numero2;
    posicion = ("segundo numero");
}else {
    mayor = numero3;
    posicion = ("tercer numero");
}
console.log("el numero mayor es: " + mayor + " y fue el: " + posicion);
alert("el numero mayor es: " + mayor + " y fue el: " + posicion);*/

//Ejercicio 3



//funcion autoejecutable o IIFI
//(()=>{
    //console.log('soy una fucion autoejecutable');
//})();

//metodos de array: filter, reduce, find, some, ever

/*const carrito = [
    {nombre: "lapto", precio: 5000, marca: "Lenovo"},
    {nombre: "Desktop", precio: 8000, marca: "HP"},
    {nombre: "Todo en uno", precio: 7000, marca: "Samsung"},
    {nombre: "SmartTV", precio: 16000, marca: "LG"},
    {nombre: "Tablet", precio: 3000, marca: "Lenovo"},
]

for(let i = 0; i < 10; i++){
   // console.log('imprimiendo la variable ${i}');
    
}

//metodos de array :foreach, filter, reduce, some, ever
carrito.forEach((producto) =>{
   //console.log('Lista de productos ${JSON.stringify(producto)}');
    //console.log(producto);
    
});

//El filter me devuelve un array
//filtra deacuerdo a una condicion 

const resultado = carrito.filter (producto => producto.precio >5000);

//console.log(resultado);

//El map, tambien devuelve un dato que puede ser un booleano , permite hacer operaciones 

const result = carrito.map((producto)=>{
    return producto.precio -(producto.precio * 0.10); //return significa devolver un dato
    //lo que usted ponga debajo del return no se va a ejecutar
    //tampoco funciona fuera de la funciom
    //aqui el return esta explicito

});

//console.log(result);

//El reduce es como una suma 
// tambien devuelve un array 

const total = carrito.reduce ((total,producto)=> total += producto.precio,0);

//console.log(total);

//El find es encontrar un elemento
const encontrar = carrito.find(producto=>producto.nombre == "Tablet");

//console.log(encontrado);

//El some busca algo o algo parecido
const alguno = carrito.some(producto=>producto.marca == "Tablet");
//console.log(alguno);

//Ever evalua si todos los elementos cumplen una condicion

const personas = [
    {nombre: "Carlos", edad: 18},
    {nombre: "Juan", edad: 18},
    {nombre: "Messi", edad: 18},
    {nombre: "Cristiano", edad: 18},
]

const mayores = Personas.every((persona)=>persona.edad ==18);
//console.log(mayores);

//El findIndex encuentra el indice de un elemento

const index = Personas.findIndex((persona)=>persona.nombre == "Cristiano");
//console.log(index);


//Los Callbacks
//Es una funcion que recibe como parametro otra funcion
//const estudiantes = ["Mateo", "Dilan", "Evelin"];
   // const nombre = prompt ("ingresa tu nombre: ")
   // const agregarAlumno = (nombre, callback) =>{
       // estudiantes.push(nombre)
        //callback(nombre);

//}


const saludo = (nombre)=>{
   // console.log('Bienvenido ${nombre} a la clase de JavaScript');
    
}

//agregarAlumno("Luisa", saludo);

//Temporizadores en javaScript, tambien son funciones asincronas
//SenTimeout ejecuta un codigo cuando se acaba un tiempo

setTimeout (()=>{
   // console.log('Me ejecuto despues de determinado tiempo');
    
},2000) //Dos mil segundos

setInterval(()=>{
    //console.log('Me ejecuto cada cierto tiempo');

},3000)

//clearInterval, clearsetTimeout

clearInterval(intervalo);


//Promesa
//las promesas son fumciones 

//codigos de estado
//100 informativos
//200 satisfactorios
//300 redirecciones
//400 errores del cliente ej 404
//500 errores del servidor


//Estado de una promesa:
//Pendiente, aceptada, rechazada


const paises = ["Colombia", "España", "USA", "Mexico"];

const promesa = (()=>{
    return new Promise((resolve, reject)=>{
    const encontrado = paises.find(pais=>pais=="Colombia");
    setTimeout(()=>{
        if(encontrado){
            resolve("Se encontro el pais ${Encontrado}")
        }else{
            reject("No se encontro")
        }
    },5000)
    })

})
promesa().then(result=>console.log(result))
         .catch(error=>console.error(error));*/

         /*const estudiantesSabado = ["Mateo", "Jose", "Luciana", "Abigail"];
         const promesa = ()=>{
            return new Promise (resolve, reject) => {
            const encontrado = estudiantesSabado.find(estudiante=>estudiante === "Mateo");
            }
         };*/

         //las funciones asincronas que hemos visto son:
         //las promesas entre este el fecth
         //los temporizadores como el setTimeout, setInterval
         //Ahora vamos a ver la asinc-await

          //getDatos();
         //async sinifica asincrono y lleva siempre el await que significa esperar
         async function getDatos(){
            const response = await fetch(url);
            const result = await response.json();
            console.log(result);
            
         }

         //Este es el metodo http get fect que viene por defecto

         (async () => {
            //El try significa intenta hacer algo
            try {
              const response = await fetch(url);
              const result = await response.json();
              console.log(result);
              
            } catch (error) {
                //El catch significa captura el error
                throw new Error("No se puede hacer la peticion" + error);
            }
         })();
