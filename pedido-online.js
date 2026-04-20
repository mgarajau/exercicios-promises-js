console.log("Iniciando pedido online");

// Removido o 'async' redundante, agora o sucesso é 'true' para o fluxo continuar
const promessaPedidoConfirmado = () => new Promise((resolve, reject) => {
    console.log("Processando o pedido...");

    setTimeout(() => {
        let sucesso = true; 
        console.log("Pedido processado.");

        if (sucesso) {
            resolve({ confirmation: true, status: "Aguardando pagamento" });
        } else {
            reject("Erro: Pedido não confirmado.");
        }
    }, 2000); // Reduzi o tempo para facilitar o teste
});

const promessaPagamentoRecebido = () => new Promise((resolve, reject) => {
    console.log("Processando o pagamento...");

    setTimeout(() => {
        let pagamentoSucesso = true;
        if (pagamentoSucesso) {
            resolve({ payment: "Recebido", status: "Pronto para envio" });
        } else {
            reject("Erro: Pagamento não recebido. Pedido cancelado.");
        }
    }, 3000);
});

// Função principal para rodar o fluxo
async function executarFluxoPedido() {
    try {
        // Passo 1: Confirmar Pedido
        const pedido = await promessaPedidoConfirmado();
        console.log("Resultado Pedido:", pedido);

        // Passo 2: Processar Pagamento (só acontece se o passo 1 der certo)
        const pagamento = await promessaPagamentoRecebido();
        console.log("Resultado Pagamento:", pagamento);

        console.log("Fluxo finalizado com sucesso!");
    } catch (erro) {
        // Captura qualquer reject que acontecer no caminho
        console.error("ALERTA DE SISTEMA:", erro);
    }
}

executarFluxoPedido();