const prisma = require("../config/prisma");

async function criarProduto(req, res) {
    try {

        const produto = await prisma.produto.create({
            data: {
                nome: req.body.nome,
                descricao: req.body.descricao,
                preco: req.body.preco
            }
        });

        return res.status(201).json(produto);

    } catch (error) {

        return res.status(500).json({
            erro: error.message
        });

    }
}

async function listarProdutos(req, res) {

    const produtos = await prisma.produto.findMany();

    return res.json(produtos);
}

async function buscarProduto(req, res) {

    const { id } = req.params;

    const produto = await prisma.produto.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!produto) {
        return res.status(404).json({
            erro: "Produto não encontrado"
        });
    }

    return res.json(produto);
}

async function atualizarProduto(req, res) {

    const { id } = req.params;

    try {

        const produto = await prisma.produto.update({
            where: {
                id: Number(id)
            },
            data: {
                nome: req.body.nome,
                descricao: req.body.descricao,
                preco: req.body.preco
            }
        });

        return res.json(produto);

    } catch (error) {

        return res.status(500).json({
            erro: error.message
        });

    }
}

async function deletarProduto(req, res) {

    const { id } = req.params;

    try {

        await prisma.produto.delete({
            where: {
                id: Number(id)
            }
        });

        return res.json({
            mensagem: "Produto removido com sucesso"
        });

    } catch (error) {

        return res.status(500).json({
            erro: error.message
        });

    }
}

module.exports = {
    criarProduto,
    listarProdutos,
    buscarProduto,
    atualizarProduto,
    deletarProduto
};
