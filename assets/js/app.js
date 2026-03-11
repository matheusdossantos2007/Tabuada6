let numero = Number(prompt("Digite um número para ver a tabuada completa:"));

for (let n = 1; n <= 10; n++) {
    document.writeln(numero + " x " + n + " = " + (numero * n) + "<br>");
}
