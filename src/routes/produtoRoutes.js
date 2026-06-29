const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
    criarProduto,
    listarProdutos,
    buscarProduto,
    atualizarProduto,
    deletarProduto
} = require("../controllers/produtoController");

router.post(
    "/",
    (req, res, next) => {
        next();
    },
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    criarProduto
);

router.get("/", listarProdutos);

router.get("/:id", buscarProduto);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    atualizarProduto
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    deletarProduto
);

module.exports = router;