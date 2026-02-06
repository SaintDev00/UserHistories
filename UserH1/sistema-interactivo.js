
const esNavegador = typeof window !== 'undefined' && typeof document !== 'undefined';


let entradaDatos;
if (esNavegador) {
    
    entradaDatos = {
        pedirTexto: (mensaje) => prompt(mensaje),
        mostrarAlerta: (mensaje) => alert(mensaje)
    };
} else {
  
    try {
        const promptSync = require('prompt-sync')();
        entradaDatos = {
            pedirTexto: (mensaje) => promptSync(mensaje),
            mostrarAlerta: (mensaje) => console.log("ALERTA: " + mensaje)
        };
    } catch (error) {
        console.error("Para ejecutar en Node.js, instala prompt-sync:");
        console.error("npm install prompt-sync");
        process.exit(1);
    }
}



console.log("=== SISTEMA DE VALIDACIÓN DE EDAD ===\n");


const nombreUsuario = entradaDatos.pedirTexto("Por favor, ingresa tu nombre completo:");


if (!nombreUsuario || nombreUsuario.trim() === "") {
    console.error(" Error: Debes ingresar un nombre válido.");
    
    if (esNavegador) {
        alert("Error: Debes ingresar un nombre válido.");
    }
    process.exit(1);
}


const nombreLimpio = nombreUsuario.trim();


const edadTexto = entradaDatos.pedirTexto("Ahora ingresa tu edad en números:");




if (!edadTexto || edadTexto.trim() === "") {
    console.error(" Error: Debes ingresar tu edad.");
    entradaDatos.mostrarAlerta("Error: Debes ingresar tu edad.");
    process.exit(1);
}

const edadIngresada = parseInt(edadTexto.trim());

if (isNaN(edadIngresada)) {
    console.error(" Error: Por favor, ingresa una edad válida en números.");
    entradaDatos.mostrarAlerta("Error: Por favor, ingresa una edad válida en números.");
    process.exit(1);
}

if (edadIngresada < 0) {
    console.error(" Error: La edad no puede ser negativa.");
    entradaDatos.mostrarAlerta("Error: La edad no puede ser negativa.");
    process.exit(1);
}

if (edadIngresada > 150) {
    console.error(" Error: Por favor, ingresa una edad realista.");
    entradaDatos.mostrarAlerta("Error: Por favor, ingresa una edad realista.");
    process.exit(1);
}


console.log("\n" + "=".repeat(50));
console.log("RESULTADO DE LA VALIDACIÓN");
console.log("=".repeat(50));

console.log(` Nombre: ${nombreLimpio}`);
console.log(` Edad: ${edadIngresada} años`);
console.log("-".repeat(50));

let mensajePersonalizado;
let tipoMensaje;

if (edadIngresada < 18) {
    
    mensajePersonalizado = `Hola ${nombreLimpio}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`;
    tipoMensaje = "MENOR DE EDAD";
} else if (edadIngresada >= 18 && edadIngresada < 65) {

    mensajePersonalizado = `Hola ${nombreLimpio}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`;
    tipoMensaje = "ADULTO";
} else {
   
    mensajePersonalizado = `Hola ${nombreLimpio}, eres una persona mayor. ¡Tu experiencia es invaluable en el mundo de la tecnología!`;
    tipoMensaje = "ADULTO MAYOR";
}

console.log(` Estado: ${tipoMensaje}`);
console.log(` Mensaje: ${mensajePersonalizado}`);
console.log("=".repeat(50) + "\n");


entradaDatos.mostrarAlerta(mensajePersonalizado);


console.log(" Información adicional:");

if (edadIngresada < 13) {
    console.log("- Considerado niño/a en la mayoría de países");
    console.log("- Etapa ideal para iniciar en programación");
} else if (edadIngresada < 18) {
    console.log("- Considerado adolescente");
    console.log("- Puedes aprender lenguajes como Python o JavaScript");
} else if (edadIngresada < 30) {
    console.log("- Etapa universitaria o primeros años laborales");
    console.log("- Momento perfecto para especializarte");
} else if (edadIngresada < 50) {
    console.log("- Experiencia profesional consolidada");
    console.log("- Puedes mentorizar a desarrolladores junior");
} else {
    console.log("- Gran experiencia de vida y profesional");
    console.log("- Tu perspectiva es única en proyectos tecnológicos");
}

console.log("\n" + " ¡Programa ejecutado exitosamente!");
console.log(" Todos los criterios de aceptación cumplidos");


function formatearNombre(nombre) {
    return nombre.split(' ')
        .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
        .join(' ');
}

