import express from 'express' // importa o framework Express

const app =  express()

// Mock
const alunos = [
        {id: 1, nome: 'Bruno', curso: 'ADS'},
        {id: 2, nome: 'Maria', curso: 'ADS'},
        {id: 3, nome: 'Lara', curso: 'ADS'},
        {id: 4, nome: 'José', curso: 'ADS'}
]

// Criando a rota raiz
app.get('/', (req, res) => {  // request = requisição do cliente e response = resposta enviada pelo servidor
    res.send('Minha API REST com Express') // resposta do servidor
})

// Rota lista alunos - GET
app.get('/alunos', (req,res) => {
    res.status(200).send(alunos); // 200: A solicitação foi bem-sucedida.
})

export default app; //preciso exportar para usar em outros módulos




