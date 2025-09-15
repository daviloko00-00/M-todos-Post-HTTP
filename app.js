const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/soma', (req, res) => { // inicio da requisição de soma
    try {
        const { numeros } = req.body;
        if (!numeros) {
            return res.status(400).send("Formato inválido. Envie { numeros: { n1, n2, n3 } }");
        }
        const { n1, n2, n3 } = numeros;
        // Verificação se são números
        if ([n1, n2, n3].some(v => v === null || v === undefined || isNaN(v))) {
            return res.status(400).send("Valores ou dados incorretos");
        }
        const soma = Number(n1) + Number(n2) + Number(n3); // soma dos valores dados assim como fazer eles serem lidos como número
        return res.status(201).json({ mensagem: `Olá, a soma dos números ${n1}, ${n2} e ${n3} é ${soma}` });

    } catch (error) {
        console.error(error);
        res.status(500).send("Erro ao enviar o método");
    }
});

// SEMPRE POR ÚLTIMO
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
