const express = require("express");
const router = express.Router();
const pool = require("../db");

// Criar pedido
router.post("/", async (req, res) => {

    try {

        const { numeroPedido, valorTotal, dataCriacao, items } = req.body;
        
        // (Mapping) convertendo informações para inserção no banco de dados
        const orderId = numeroPedido.split("-")[0];
        const value = valorTotal;
        const creationDate = new Date(dataCriacao);

        await pool.query(
            `INSERT INTO "Order"(orderId,value,creationDate)
             VALUES ($1,$2,$3)`,
            [orderId, value, creationDate]
        );

        for (let item of items) {

            await pool.query(
                `INSERT INTO Items(orderId,productId,quantity,price)
                 VALUES ($1,$2,$3,$4)`,
                [
                    orderId,
                    parseInt(item.idItem),
                    item.quantidadeItem,
                    item.valorItem
                ]
            );
        }

        res.status(201).json({ message: "Pedido criado com sucesso" });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});

// Buscar pedido
router.get("/:orderId", async (req, res) => {

    try {

        const { orderId } = req.params;

        const order = await pool.query(
            `SELECT * FROM "Order" WHERE orderId = $1`,
            [orderId]
        );

        const items = await pool.query(
            `SELECT productId,quantity,price
             FROM Items WHERE orderId = $1`,
            [orderId]
        );

        if (order.rows.length === 0) {
            return res.status(404).json({ message: "Pedido não encontrado" });
        }

        res.json({
            ...order.rows[0],
            items: items.rows
        });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});

// Listar pedidos
router.get("/list/all", async (req, res) => {

    try {

        const orders = await pool.query(`SELECT * FROM "Order"`);

        res.json(orders.rows);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});

// Atualizar pedido
router.put("/:orderId", async (req, res) => {

    try {

        const { orderId } = req.params;
        const { valorTotal } = req.body;

        await pool.query(
            `UPDATE "Order"
             SET value = $1
             WHERE orderId = $2`,
            [valorTotal, orderId]
        );

        res.json({ message: "Pedido atualizado" });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});

// Deletar pedido
router.delete("/:orderId", async (req, res) => {

    try {

        const { orderId } = req.params;

        await pool.query(`DELETE FROM Items WHERE orderId=$1`, [orderId]);

        await pool.query(`DELETE FROM "Order" WHERE orderId=$1`, [orderId]);

        res.json({ message: "Pedido deletado" });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});

module.exports = router;