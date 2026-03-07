require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const orderRoutes = require("./routes/orderRoutes");
const verifyToken = require("./middleware/authMiddleware");
const { login } = require("./auth");

// Cria a aplicação Express
const app = express();

// Middleware que permite a API entender requisições em JSON
app.use(bodyParser.json());

// Define as rotas
app.use("/order", verifyToken, orderRoutes);
app.use("/login", login)

// Inicia o servidor na porta definida no arquivo .env
app.listen(process.env.PORT, () => {
    console.log(`API rodando na porta ${process.env.PORT}`);
});