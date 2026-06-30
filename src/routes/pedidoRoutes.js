const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
    criarPedido,
    listarPedidos,
    buscarPedido,
    atualizarStatusPedido,
    cancelarPedido
} = require("../controllers/pedidoController");

router.post(
    "/",
    authMiddleware,
    roleMiddleware(["CLIENTE", "ADMIN"]),
    criarPedido
);

router.get(
    "/",
    authMiddleware,
    roleMiddleware(["ADMIN", "ATENDENTE"]),
    listarPedidos
);

router.get(
    "/:id",
    authMiddleware,
    buscarPedido
);

router.patch(
    "/:id/status",
    authMiddleware,
    roleMiddleware(["ADMIN", "ATENDENTE"]),
    atualizarStatusPedido
);

router.patch(
    "/:id/cancelar",
    authMiddleware,
    roleMiddleware(["ADMIN", "ATENDENTE"]),
    cancelarPedido
);

module.exports = router;
