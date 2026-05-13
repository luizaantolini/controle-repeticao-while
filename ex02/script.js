let num = parseInt(prompt("Digite um número inteiro para somar:"));
let soma = 0;

prompt("Deseja somar outro número? (Digite 'sim' para continuar ou 'não' para finalizar)");

while (confirm("Deseja somar outro número?")) {
    num = parseInt(prompt("Digite um número inteiro para somar:"));
    soma += num;
}
alert("A soma total é: " + soma);