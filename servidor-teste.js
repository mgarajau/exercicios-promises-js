console.log("Iniciando o servidor");

const promessaDeBusca = new Promise((resolve, reject) => {
    console.log("Iniciando a busca de dados no servidor");

// Simulando uma operação assíncrona, como uma requisição a um servidor
    setTimeout(() => {
        let sucesso = true; // Simulando o sucesso da operação

        if (sucesso) {
            resolve({ name: "Matheus", age: 22 });
        } else {
            reject("Erro: Dados não encontrados.");
        }
    },5000);// Simulando um atraso de 5 segundos

});

console.log("Aguardando a resposta do servidor...");

promessaDeBusca
    .then(console.log) // Quando a promessa for resolvida, o resultado será impresso no console
    .catch(console.log); // Se a promessa for rejeitada, o erro será impresso no console