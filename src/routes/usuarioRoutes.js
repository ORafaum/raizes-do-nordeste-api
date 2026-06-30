const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
    criarUsuario
} = require("../controllers/usuarioController");

router.post("/", criarUsuario);

router.get(
    "/teste",
    authMiddleware,
    (req, res) => {
        return res.json({
            mensagem: "rota protegida",
            usuario: req.usuario
        });
    }
);

module.exports = router;
