// ===== EJERCICIO 1: FUNCIÓN TRADICIONAL =====
function esPar(numero) {
    if (numero % 2 == 0) {
        return "PAR";
    } else {
        return "IMPAR";
    }
}

function ejercicio1() {
    const numero = document.getElementById('num1').value;
    if (numero.trim() === '') {                    // ← comprobación
        document.getElementById('res1').innerHTML =
            "Por favor pon un número valido";
        return;
    }
    const resultado = esPar(numero);
    document.getElementById('res1').innerHTML =
        "El número " + numero + " es " + resultado;
}

// ===== EJERCICIO 2: FUNCIÓN ANÓNIMA =====
const calcularFactorial = function(numero) {
    let resultado = 1;
    for (let i = 1; i <= numero; i++) {
        resultado = resultado * i;
    }
    return resultado;
};

function ejercicio2() {
    const numero = document.getElementById('num2').value;
    if (numero.trim() === '') {                    // ← comprobación
        document.getElementById('res2').innerHTML =
            "Por favor pon un número valido";
        return;
    }
    const resultado = calcularFactorial(numero);
    document.getElementById('res2').innerHTML =
        "Factorial de " + numero + " = " + resultado;
}

// ===== EJERCICIO 3: ARROW FUNCTION =====
const calcularCuadrado = (numero) => numero * numero;

function ejercicio3() {
    const numero = document.getElementById('num3').value;
    if (numero.trim() === '') {                    // ← comprobación
        document.getElementById('res3').innerHTML =
            "Por favor pon un número valido";
        return;
    }
    const resultado = calcularCuadrado(numero);
    document.getElementById('res3').innerHTML =
        numero + " al cuadrado = " + resultado;
}

// ===== EJERCICIO 4: COMPARACIÓN =====
// Forma 1: Función Tradicional
function cuadrado1(numero) {
    return numero * numero;
}

// Forma 2: Función Anónima
const cuadrado2 = function(numero) {
    return numero * numero;
};

// Forma 3: Arrow Function
const cuadrado3 = (numero) => numero * numero;

function ejercicio4() {
    const numero = document.getElementById('num4').value;
    if (numero.trim() === '') {                    // ← comprobación
        document.getElementById('res4').innerHTML =
            "Por favor pon un número valido";
        return;
    }
    const res1 = cuadrado1(numero);
    const res2 = cuadrado2(numero);
    const res3 = cuadrado3(numero);

    document.getElementById('res4').innerHTML =
        "Tradicional: " + res1 + "<br>" +
        "Anónima: " + res2 + "<br>" +
        "Arrow: " + res3;
}

// ===== EJERCICIO 5: COMBINACIÓN =====
function paso1(numero) {
    document.getElementById('res5').innerHTML =
        "Paso 1: Función Tradicional<br>";
    paso2(numero);
}

const paso2 = function(numero) {
    document.getElementById('res5').innerHTML +=
        "Paso 2: Función Anónima<br>";
    paso3(numero);
};

const paso3 = (numero) => {
    const cuadrado = numero * numero;
    document.getElementById('res5').innerHTML +=
        "Paso 3: Arrow Function<br>" +
        "Resultado: " + numero + "² = " + cuadrado;
};

function ejercicio5() {
    const numero = document.getElementById('num5').value;
    if (numero.trim() === '') {                    // ← comprobación
        document.getElementById('res5').innerHTML =
            "Por favor pon un número valido";
        return;
    }
    paso1(numero);
}