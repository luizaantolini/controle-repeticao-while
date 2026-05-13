let senha = 1010;
senha = parseFloat(prompt("Por favor, digite a senha para acessar o sistema (apenas números):"));

do {
    alert("Senha incorreta. Tente novamente.");
    senha = parseFloat(prompt("Por favor, digite a senha para acessar o sistema (apenas números):"));
    } while (senha !== 1010);

if (senha === 1010) {
    alert("Senha correta. Acesso concedido.");
}