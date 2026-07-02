import { Persona } from "./classPersona.js"

export class Desarrollador extends Persona{
    programar(){
        return `${this.nombre} esta programando...`
    }
}