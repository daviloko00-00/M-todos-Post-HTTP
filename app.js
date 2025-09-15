const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/soma', (req, res)=>{
    try {
        const {numeros} = req.body;
        console.log(numeros);
        if (isNaN(numeros.n1) ||isNaN(numeros.n2) ||isNaN(numeros.n3) || numeros===null ){
            res.status(400).send("Valores ou dados incorretos")
        }
        const soma = n1+n2+n3;
        res.status(201).json(`Olá,a soma dos números ${n1}, ${n2} e ${n3} é ${soma}`)
    } catch (error) {
        console.error(error)
        res.status(500).send("Erro ao enviar o método")
    }
})


//SEMPRE POR ULTIMO
app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});