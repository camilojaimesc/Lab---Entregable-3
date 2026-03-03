// Paso 1: Declaración inicial (valores de ejemplo)
let numero1;
let numero2;
let operacion;

// Paso 2: Función para realizar operaciones
function realizarOperacion(num1, num2, operacion) {

    if (operacion === "suma") {
        return num1 + num2;

    } else if (operacion === "resta") {
        return num1 - num2;

    } else if (operacion === "multiplicacion") {
        return num1 * num2;

    } else if (operacion === "division") {

        if (num2 === 0) {
            return "Error: No se puede dividir entre cero";
        }

        return num1 / num2;

    } else {
        return "Error: Operación no válida";
    }
}

// Paso 4: Bucle para múltiples operaciones
while (true) {

    operacion = prompt("Ingrese la operación (suma, resta, multiplicacion, division) o escriba 'salir' para terminar:");

    if (operacion === "salir") {
        alert("Gracias por usar la calculadora. ¡Hasta luego!");
        break;
    }

    numero1 = parseFloat(prompt("Ingrese el primer número:"));
    numero2 = parseFloat(prompt("Ingrese el segundo número:"));

    // Validación de números
    if (isNaN(numero1) || isNaN(numero2)) {
        alert("Error: Debe ingresar números válidos.");
        continue;
    }

    let resultado = realizarOperacion(numero1, numero2, operacion);

    alert("Resultado: " + resultado);
}