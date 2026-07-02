
//
/**
 * si debeFallar es false: enviamos un arreglo simulado, true: enviamos mensaje de error
 * @param {*} debeFallar 
 * @returns Promise que recibe 2 funciones
 */
export function obtenerUsuarios(debeFallar) {
    
    return new Promise((resolve, reject) => {
        
        
        setTimeout(() => {
            if (debeFallar) {
                
                reject("Error: No se pudo conectar a la base de datos.");
            } else {
                
                const datosSimulados = ["Cesar", "Demian", "Quiroz"];
                resolve(datosSimulados);
            }
        }, 3000);

    });
}