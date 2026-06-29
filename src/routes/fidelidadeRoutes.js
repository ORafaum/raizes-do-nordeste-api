const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
    consultarFidelidade
} = require("../controllers/fidelidadeController");

router.get("/:usuarioId", authMiddleware, consultarFidelidade);

module.exports = router;