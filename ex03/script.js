let secreto = 7;
let palpite;

alert("Bem-vindo ao jogo de adivinhação! Tente adivinhar o número secreto entre 1 e 10.");

do {
    palpite = parseInt(prompt("Digite seu palpite:"));

    if (palpite < secreto) {
        alert("Muito baixo! Tente um número maior.");
    } else if (palpite > secreto) {
        alert("Muito alto! Tente um número menor.");
    }

} while (palpite !== secreto);

alert("Parabéns! Você adivinhou o número secreto.");