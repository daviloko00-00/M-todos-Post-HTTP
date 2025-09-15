const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/mensagem', (req, res)=>{
    try {
        const {dados} = req.body;
        console.log(dados);
        if (isNaN(dados.idade) || !isNaN(dados.nome) || !isNaN(dados.time)){
            res.status(400).send("Valores ou dados incorretos")
        }
        res.status(201).json(`Olá ${dados.nome}, você tem ${dados.idade} e torce para o ${dados.time}, que timão`)
    } catch (error) {
        console.error(error)
        res.status(500).send("Erro ao enviar o método")
    }
})


//SEMPRE POR ULTIMO
app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});