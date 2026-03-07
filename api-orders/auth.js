const jwt = require("jsonwebtoken");
require("dotenv").config();

// Pega a chave secreta usada para assinar o token
const SECRET = process.env.JWT_SECRET;

// Função de login simulada
function login(req, res) {

    const { username, password } = req.body;

    if (username === "admin" && password === "123") {

        // Cria um token JWT
        const token = jwt.sign(
            // Payload: dados que serão armazenados dentro do token
            { user: username },
            SECRET,
            { expiresIn: "1h" }
        );

        return res.json({
            message: "Login realizado",
            token: token
        });
    }
    // Caso usuário ou senha estejam errados retorna erro 401
    return res.status(401).json({
        message: "Usuário ou senha inválidos"
    });
}

module.exports = { login };