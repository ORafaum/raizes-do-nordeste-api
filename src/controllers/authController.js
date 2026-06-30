const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function login(req, res) {

    const { email, senha } = req.body;

    const usuario = await prisma.usuario.findUnique({
        where: {
            email
        }
    });

    if (!usuario) {
        return res.status(401).json({
            erro: "Usuário não encontrado"
        });
    }

    const senhaValida = await bcrypt.compare(
        senha,
        usuario.senha
    );

    if (!senhaValida) {
        return res.status(401).json({
            erro: "Senha inválida"
        });
    }

    const token = jwt.sign(
        {
            id: usuario.id,
            role: usuario.role
        },
        "segredo_tcc",
        {
            expiresIn: "1d"
        }
    );

    return res.json({
        token
    });
}

module.exports = {
    login
};
