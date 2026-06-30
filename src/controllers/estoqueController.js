const prisma = require("../config/prisma");

async function criarEstoque(req, res) {
    try {
        const estoque = await prisma.estoque.create({
            data: {
                produtoId: req.body.produtoId,
                unidadeId: req.body.unidadeId,
                quantidade: req.body.quantidade
            },
            include: {
                produto: true,
                unidade: true
            }
        });

        return res.status(201).json(estoque);

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

async function listarEstoques(req, res) {
    const estoques = await prisma.estoque.findMany({
        include: {
            produto: true,
            unidade: true
        }
    });

    return res.json(estoques);
}

async function buscarEstoque(req, res) {
    const { id } = req.params;

    const estoque = await prisma.estoque.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            produto: true,
            unidade: true
        }
    });

    if (!estoque) {
        return res.status(404).json({
            erro: "Estoque não encontrado"
        });
    }

    return res.json(estoque);
}

async function atualizarEstoque(req, res) {
    const { id } = req.params;

    try {
        const estoqueExiste = await prisma.estoque.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!estoqueExiste) {
            return res.status(404).json({
                erro: "Estoque não encontrado"
            });
        }

        const estoque = await prisma.estoque.update({
            where: {
                id: Number(id)
            },
            data: {
                quantidade: req.body.quantidade
            },
            include: {
                produto: true,
                unidade: true
            }
        });

        return res.json(estoque);

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

async function deletarEstoque(req, res) {
    const { id } = req.params;

    try {
        const estoqueExiste = await prisma.estoque.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!estoqueExiste) {
            return res.status(404).json({
                erro: "Estoque não encontrado"
            });
        }

        await prisma.estoque.delete({
            where: {
                id: Number(id)
            }
        });

        return res.json({
            mensagem: "Estoque removido com sucesso"
        });

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

module.exports = {
    criarEstoque,
    listarEstoques,
    buscarEstoque,
    atualizarEstoque,
    deletarEstoque
};
