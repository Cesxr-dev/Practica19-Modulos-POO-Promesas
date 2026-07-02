export class Persona {
    nombre;
    edad;

    
    constructor(nombre = "Desconocido", edad = 0) {
        this.nombre = nombre;
        this.edad = edad;
    }

    
    saludar() {
        return `Hola, soy ${this.nombre}.`;
    }

    // 4. Método privado
    #metodoSecreto() {
        return "Este es un mensaje privado.";
    }

    // muestra el metodoSecreto 
    mostrarSecreto() {
        return this.#metodoSecreto(); 
    }
}