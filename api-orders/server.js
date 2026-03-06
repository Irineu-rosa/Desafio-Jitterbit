require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(bodyParser.json());
app.use("/order", orderRoutes);

app.listen(process.env.PORT, () => {
    console.log(`API rodando na porta ${process.env.PORT}`);
});