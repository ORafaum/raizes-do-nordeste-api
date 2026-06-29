const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
    criarEstoque,
    listarEstoques,
    buscarEstoque,
    atualizarEstoque,
    deletarEstoque
} = require("../controllers/estoqueController");

router.post(
    "/",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    criarEstoque
);

router.get("/", listarEstoques);

router.get("/:id", buscarEstoque);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    atualizarEstoque
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    deletarEstoque
);

module.exports = router;