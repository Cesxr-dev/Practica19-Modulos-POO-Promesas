import { saludo } from "./independiente.js";
import {Desarrollador} from "./hijaDesarrollador.js";
import {Persona } from "./classPersona.js";
import { obtenerUsuarios } from "./promise.js";


saludo("Cesar");

//Clase padre Persona
const persona1 = new Persona("Demian",21);
const personaVacia = new Persona();

//Clase hija Desarrollador
const dev1 = new Desarrollador("Cesar",21);


console.log(persona1.saludar());
console.log(persona1.mostrarSecreto());

console.log(personaVacia.saludar());

console.log(dev1.programar());


//PROMISE
console.log("Iniciando peticion...");

//La promesa se cumple entra al then
obtenerUsuarios(false)
    .then((usuarios) => {
        console.log("Exito! Datos recibidos:", usuarios);
    })
    .catch((error) => {
        console.error("Hubo un problema:", error);
    });

//La promesa falla entra al catch
obtenerUsuarios(true)
    .then((usuarios) => {
        console.log("Exito! Datos recibidos:", usuarios);
    })
    .catch((error) => {
        console.error("Hubo un problema:", error);
    });



async function ejecutarProceso() {
    try {
        console.log("Iniciando proceso con Async/Await...");
        

        const usuarios = await obtenerUsuarios(false); 
        
        console.log("Exito en Async/Await! Datos:", usuarios);
        
    } catch (error) {
        // Si la promesa se rechaza
        console.error("Se capturo un error en el bloque catch:", error);
    }
}

ejecutarProceso();




