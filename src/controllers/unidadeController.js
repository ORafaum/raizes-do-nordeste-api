const prisma = require("../config/prisma");

async function criarUnidade(req, res) {
    try {
        const unidade = await prisma.unidade.create({
            data: {
                nome: req.body.nome,
                cidade: req.body.cidade
            }
        });

        return res.status(201).json(unidade);

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

async function listarUnidades(req, res) {
    const unidades = await prisma.unidade.findMany();

    return res.json(unidades);
}

async function buscarUnidade(req, res) {
    const { id } = req.params;

    const unidade = await prisma.unidade.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!unidade) {
        return res.status(404).json({
            erro: "Unidade não encontrada"
        });
    }

    return res.json(unidade);
}

async function atualizarUnidade(req, res) {
    const { id } = req.params;

    try {
        const unidadeExiste = await prisma.unidade.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!unidadeExiste) {
            return res.status(404).json({
                erro: "Unidade não encontrada"
            });
        }

        const unidade = await prisma.unidade.update({
            where: {
                id: Number(id)
            },
            data: {
                nome: req.body.nome,
                cidade: req.body.cidade
            }
        });

        return res.json(unidade);

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

async function deletarUnidade(req, res) {
    const { id } = req.params;

    try {
        const unidadeExiste = await prisma.unidade.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!unidadeExiste) {
            return res.status(404).json({
                erro: "Unidade não encontrada"
            });
        }

        await prisma.unidade.delete({
            where: {
                id: Number(id)
            }
        });

        return res.json({
            mensagem: "Unidade removida com sucesso"
        });

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

module.exports = {
    criarUnidade,
    listarUnidades,
    buscarUnidade,
    atualizarUnidade,
    deletarUnidade
};
