let buscarDadosServidor = async () => new Promise((resolve, reject) => {
    console.log("Iniciando a busca de dados no servidor");

// Simulando uma operação assíncrona, como uma requisição a um servidor
    setTimeout(() => {
        let sucesso = true; // Simulando um resultado de sucesso ou falha
        if (sucesso) {
            resolve({ name: "Matheus", age: 22 });
        } else {
            reject("Erro: Dados não encontrados.");
        }
    },5000);// Simulando um atraso de 5 segundos

})



const data = await buscarDadosServidor();
console.log(data)