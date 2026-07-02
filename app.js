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
        console.log("¡Éxito! Datos recibidos:", usuarios);
    })
    .catch((error) => {
        console.error("Hubo un problema:", error);
    });

//La promesa falla entra al catch
obtenerUsuarios(true)
    .then((usuarios) => {
        console.log("¡Éxito! Datos recibidos:", usuarios);
    })
    .catch((error) => {
        console.error("Hubo un problema:", error);
    });




