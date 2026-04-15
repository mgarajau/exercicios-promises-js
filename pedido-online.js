console.log("Iniciando pedido online");

let promessaPedidoConfirmado = new Promise((resolve, reject) => {
    console.log("Processando o pedido...");


setTimeout(() => {
    let sucesso = false; // Simulando o sucesso do processo de pedido
    console.log("Pedido processado.");

    if (sucesso) {
        console.log("Aguardando pagamento do pedido...");
        resolve( {confirmation: true, payment: "Aguardando pagamento" } );
    } else {
        reject("Erro: Pedido não confirmado.");
    }
}, 5000); // Simulando um atraso de 5 segundos
});

let promessaPagamentoRecebido = () => new Promise ((resolve, reject) => {
    console.log("Processando o pagamento...");

    setTimeout(() => {
        let pagamentoSucesso = true; // Simulando o sucesso do pagamento
        if (pagamentoSucesso) {
            console.log("Pagamento recebido com sucesso!");
            resolve({ payment: "Recebido" });
        } else {
            reject("Erro: Pagamento não recebido. Pedido cancelado.");
        }
    }, 10000); // Simulando um atraso de 10 segundos

});


const promessaResolvida = promessaPedidoConfirmado
    .then((pedido) => {
        console.log({pedido})
        return promessaPagamentoRecebido(pedido);
    })

    .then((pagamento) => {
        console.log({pagamento})
        console.log("Pagamento aprovado! Aguardando o envio do pedido...");
    })
 
    .catch((error) => {
        console.log({error})
        console.log("Ocorreu um erro no processo do pedido.");
    });
