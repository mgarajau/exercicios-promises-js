console.log("Iniciando o servidor");
let counter = 0;
let sucesso = false;

const promessaDeBusca = () => new Promise((resolve, reject) => {
    console.log("Iniciando a busca de dados no servidor");

// Simulando uma operação assíncrona, como uma requisição a um servidor
    setTimeout(() => {
        if (counter > 0) sucesso = true; // Simulando o sucesso da busca de dados   
        else counter++; // Incrementando o contador para simular uma tentativa de busca bem-sucedida na próxima vez
        if (sucesso) {
            resolve({ name: "Matheus", age: 22 });
        } else {
            reject("Erro: Dados não encontrados.");
        }
    },5000);// Simulando um atraso de 5 segundos

});



promessaDeBusca()
    .then(console.log)
    .catch((error) => {
        console.log({error})
        console.log("Ocorreu um erro na busca de dados. Tentando novamente...");
        
        promessaDeBusca()
            .then(console.log)
            .catch(console.log)
            });
 