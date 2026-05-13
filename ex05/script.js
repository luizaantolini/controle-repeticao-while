let total = 0;
let escolha;

alert("Bem-vindo à cafeteria! Faça seu pedido selecionando os itens do menu.");

do {
    escolha = prompt("Menu:\n1 - Café Expresso (R$ 5,00)\n2 - Cappuccino (R$ 7,00)\n3 - Pão de Queijo (R$ 4,00)\n0 - Finalizar Pedido");

    switch (escolha) {
        case '1':
            total += 5;
            alert("Café Expresso adicionado ao pedido.");
            break;
        case '2':
            total += 7;
            alert("Cappuccino adicionado ao pedido.");
            break;
        case '3':
            total += 4;
            alert("Pão de Queijo adicionado ao pedido.");
            break;
        case '0':
            break;
        default:
            alert("Opção inválida");
    }
} while (escolha !== '0');

alert(`Pedido finalizado. O total da sua conta é R$ ${total.toFixed(2)}`);
