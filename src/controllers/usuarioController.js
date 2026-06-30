const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");

async function criarUsuario(req, res) {
    try {

        const senhaHash = await bcrypt.hash(req.body.senha, 10);

        const usuario = await prisma.usuario.create({
            data: {
                nome: req.body.nome,
                email: req.body.email,
                senha: senhaHash,
                role: req.body.role
            },
            select: {
                id: true,
                nome: true,
                email: true,
                role: true,
                createdAt: true,
                updatedAt: true
            }
        });

        return res.status(201).json(usuario);

    } catch (error) {

        if (error.code === "P2002") {
            return res.status(400).json({
                erro: "E-mail já cadastrado"
            });
        }

        return res.status(500).json({
            erro: error.message
        });

    }
}

module.exports = {
    criarUsuario
};
