//Exercicio 1
const mensagem = new Promise((resolve, reject) => {
    //Exercicio 2
    let sucesso = false; // Altere para 'false' para testar o reject
    setTimeout(() => {
        if (sucesso) {
            resolve("Olá mundo!");
        } else {
            reject("Erro: Falha ao processar a mensagem.");
        }   }, 2000);
});

try {
    mensagem.then(resultado => {
        console.log(resultado);
    }).catch(erro => {
        console.error(erro);
    });     
} catch (erro) {
    console.error("ALERTA DE SISTEMA:", erro);
}

