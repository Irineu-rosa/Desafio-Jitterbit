const jwt = require("jsonwebtoken");
require("dotenv").config();

const SECRET = process.env.JWT_SECRET;

// Função middleware que será usada para verificar o token nas rotas protegidas
function verifyToken(req, res, next) {

    // Pega o token que vem no header da requisição
    // Geralmente vem no formato: Authorization: Bearer TOKEN_AQUI
    const token = req.headers["authorization"];

    // Se não existir token no header retorna erro 403 (acesso proibido)
    if (!token) {
        return res.status(403).json({
            message: "Token não fornecido"
        });
    }
    
    // Remove o texto "Bearer " que vem antes do token
    // Exemplo: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
    const tokenWithoutBearer = token.replace("Bearer ", "");

    // Verifica se o token é válido usando a chave secreta

    jwt.verify(tokenWithoutBearer, SECRET, (err, decoded) => {
    // Se der erro significa que o token é inválido ou expirou
        if (err) {
            return res.status(401).json({
                message: "Token inválido"
            });
        }

        // Se o token for válido, os dados decodificados do token
        // são adicionados na requisição
        req.user = decoded;

        // Chama o próximo middleware ou rota
        next();
    });
}

module.exports = verifyToken;