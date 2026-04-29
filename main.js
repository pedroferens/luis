function calcularOperacoes(a, b, c) {
    let soma = a + b + c;
    let subtracao = a - b - c;
    let multiplicacao = a * b * c;
    let divisao = a / b / c;

    return (
        "Soma: " +
        soma +
        "\nSubtração: " +
        subtracao +
        "\nMultiplicação: " +
        multiplicacao +
        "\nDivisão: " +
        divisao
    );
}

let num1 = Number(prompt("Digite o primeiro número:"));
let num2 = Number(prompt("Digite o segundo número:"));
let num3 = Number(prompt("Digite o terceiro número:"));

alert(calcularOperacoes(num1, num2, num3));