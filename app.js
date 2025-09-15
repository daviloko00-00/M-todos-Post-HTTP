const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

// Definição dos dados de login
const usuario = "dcs";
const senha = "dcs241008";

app.post('/login', (req, res) => {
    try {
        // Acessa o objeto "login" dentro do body
        const { login } = req.body; 
        if (!login) {
            return res.status(400).send("Formato inválido. Envie um JSON no formato { login: { user, pass } }");
        }
        const { user, pass } = login;
        console.log("Tentativa de login:", user, pass);
        // Validações
        if (!user || !pass) {
            return res.status(400).send("Preencha usuário e senha.");
        }
        if (user !== usuario || pass !== senha) {
            return res.status(401).send("Usuário ou senha incorretos.");// diferenes saidas em casos de erros diferentes
        }
        // Sucesso
        return res.status(200).json({ mensagem: `Bem-vindo de volta, ${user}!!!`});
    } catch (error) {
        console.error(error);
        res.status(500).send("Erro ao processar o login.");
    }
});

// SEMPRE POR ÚLTIMO
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
