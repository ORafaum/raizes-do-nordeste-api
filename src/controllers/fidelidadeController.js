const prisma = require("../config/prisma");

async function consultarFidelidade(req, res) {
    const { usuarioId } = req.params;

    try {
        const fidelidade = await prisma.fidelidade.findUnique({
            where: {
                usuarioId: Number(usuarioId)
            },
            include: {
                usuario: {
                    select: {
                        id: true,
                        nome: true,
                        email: true,
                        role: true
                    }
                }
            }
        });

        if (!fidelidade) {
            return res.status(404).json({
                erro: "Fidelidade não encontrada para este usuário"
            });
        }

        return res.json(fidelidade);

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

module.exports = {
    consultarFidelidade
};
