const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const {
    criarUnidade,
    listarUnidades,
    buscarUnidade,
    atualizarUnidade,
    deletarUnidade
} = require("../controllers/unidadeController");

router.post(
    "/",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    criarUnidade
);

router.get("/", listarUnidades);

router.get("/:id", buscarUnidade);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    atualizarUnidade
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["ADMIN"]),
    deletarUnidade
);


module.exports = router;