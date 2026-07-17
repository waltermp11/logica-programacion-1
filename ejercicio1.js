const prompt = require("prompt-sync")();


let numero1 = Number(prompt("Ingrese numero 1: "));
let numero2 = Number(prompt("Ingrese numero 2: "));
let numero3 = Number(prompt("Ingrese numero 3: "));


let mayor, centro, menor;


if (numero1 === numero2 && numero2 === numero3) {
    console.log("Los números son iguales.");
} else if (numero1 === numero2 || numero1 === numero3 || numero2 === numero3) {
    console.log("Hay números iguales.");
}


if (numero1 >= numero2 && numero1 >= numero3) {
    mayor = numero1;
    if (numero2 >= numero3) {
        centro = numero2;
        menor = numero3;
    } else {
        centro = numero3;
        menor = numero2;
    }
} 

else if (numero2 >= numero1 && numero2 >= numero3) {
    mayor = numero2;
    if (numero1 >= numero3) {
        centro = numero1;
        menor = numero3;
    } else {
        centro = numero3;
        menor = numero1;
    }
} 

    mayor = numero3;
    if (numero1 >= numero2) {
        centro = numero1;
        menor = numero2;
    } else {
        centro = numero2;
        menor = numero1;
    }
}

console.log("-----------------------------------------");
console.log("De mayor a menor: " + mayor + ", " + centro + ", " + menor);
console.log("De menor a mayor: " + menor + ", " + centro + ", " + mayor);