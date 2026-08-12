import express from 'express' // importa o framework Express

const app =  express()

// Criando a rota raiz
app.get('/', (req, res) => {  // request = requisição do cliente e response = resposta enviada pelo servidor
    res.send('Minha API REST com Express') // resposta do servidor
})

// Rota lista alunos - GET
app.get('/alunos', (req,res) => {
    res.status(200).send(alunos); // 200: A solicitação foi bem-sucedida.
})

export default app; //preciso exportar para usar em outros módulos




