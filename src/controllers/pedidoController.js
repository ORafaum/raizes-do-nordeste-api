const prisma = require("../config/prisma");

function processarPagamentoMock() {
    return Math.random() > 0.3;
}

async function criarPedido(req, res) {
    try {
        const { clienteId, unidadeId, canalPedido, itens } = req.body;

        if (!clienteId || !unidadeId || !canalPedido || !itens || itens.length === 0) {
            return res.status(400).json({
                erro: "Dados do pedido incompletos"
            });
        }

        const cliente = await prisma.usuario.findUnique({
            where: {
                id: Number(clienteId)
            }
        });

        if (!cliente) {
            return res.status(404).json({
                erro: "Cliente não encontrado"
            });
        }

        const unidade = await prisma.unidade.findUnique({
            where: {
                id: Number(unidadeId)
            }
        });

        if (!unidade) {
            return res.status(404).json({
                erro: "Unidade não encontrada"
            });
        }

        let total = 0;
        const itensCalculados = [];

        for (const item of itens) {
            const produto = await prisma.produto.findUnique({
                where: {
                    id: Number(item.produtoId)
                }
            });

            if (!produto) {
                return res.status(404).json({
                    erro: `Produto ${item.produtoId} não encontrado`
                });
            }

            const estoque = await prisma.estoque.findFirst({
                where: {
                    produtoId: Number(item.produtoId),
                    unidadeId: Number(unidadeId)
                }
            });

            if (!estoque) {
                return res.status(404).json({
                    erro: `Estoque não encontrado para o produto ${produto.nome} nesta unidade`
                });
            }

            if (estoque.quantidade < Number(item.quantidade)) {
                return res.status(409).json({
                    erro: "Estoque insuficiente",
                    produto: produto.nome,
                    disponivel: estoque.quantidade,
                    solicitado: item.quantidade
                });
            }

            const subtotal = produto.preco * Number(item.quantidade);
            total += subtotal;

            itensCalculados.push({
                produtoId: produto.id,
                quantidade: Number(item.quantidade),
                precoUnitario: produto.preco,
                estoqueId: estoque.id
            });
        }

        const pagamentoAprovado = processarPagamentoMock();

        const statusPedido = pagamentoAprovado ? "PAGO" : "CANCELADO";
        const statusPagamento = pagamentoAprovado ? "APROVADO" : "RECUSADO";

        const pedido = await prisma.$transaction(async (tx) => {
            const novoPedido = await tx.pedido.create({
                data: {
                    clienteId: Number(clienteId),
                    unidadeId: Number(unidadeId),
                    canalPedido,
                    status: statusPedido,
                    total,
                    itens: {
                        create: itensCalculados.map((item) => ({
                            produtoId: item.produtoId,
                            quantidade: item.quantidade,
                            precoUnitario: item.precoUnitario
                        }))
                    },
                    pagamento: {
                        create: {
                            valor: total,
                            status: statusPagamento
                        }
                    }
                },
                include: {
                    cliente: {
                        select: {
                            id: true,
                            nome: true,
                            email: true,
                            role: true
                        }
                    },
                    unidade: true,
                    itens: {
                        include: {
                            produto: true
                        }
                    },
                    pagamento: true
                }
            });

            if (pagamentoAprovado) {
                for (const item of itensCalculados) {
                    await tx.estoque.update({
                        where: {
                            id: item.estoqueId
                        },
                        data: {
                            quantidade: {
                                decrement: item.quantidade
                            }
                        }
                    });
                }

                const pontosGanhos = Math.floor(total / 10);

                await tx.fidelidade.upsert({
                    where: {
                        usuarioId: Number(clienteId)
                    },
                    update: {
                        pontos: {
                            increment: pontosGanhos
                        }
                    },
                    create: {
                        usuarioId: Number(clienteId),
                        pontos: pontosGanhos
                    }
                });
            }

            return novoPedido;
        });

        return res.status(201).json(pedido);

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}


async function listarPedidos(req, res) {
    const pedidos = await prisma.pedido.findMany({
        include: {
                cliente: {
                    select: {
                        id: true,
                        nome: true,
                        email: true,
                        role: true
                    }
                },
                unidade: true,
                itens: {
                    include: {
                        produto: true
                    }
                },
                pagamento: true
            }
    });

    return res.json(pedidos);
}

async function buscarPedido(req, res) {
    const { id } = req.params;

    const pedido = await prisma.pedido.findUnique({
        where: {
            id: Number(id)
        },
        include: {
                cliente: {
                    select: {
                        id: true,
                        nome: true,
                        email: true,
                        role: true
                    }
                },
                unidade: true,
                itens: {
                    include: {
                        produto: true
                    }
                },
                pagamento: true
            }
    });

    if (!pedido) {
        return res.status(404).json({
            erro: "Pedido não encontrado"
        });
    }

    return res.json(pedido);
}

async function atualizarStatusPedido(req, res) {
    const { id } = req.params;
    const { status } = req.body;

    try {
        const pedidoExiste = await prisma.pedido.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!pedidoExiste) {
            return res.status(404).json({
                erro: "Pedido não encontrado"
            });
        }

        const pedido = await prisma.pedido.update({
            where: {
                id: Number(id)
            },
            data: {
                status
            },
            include: {
                cliente: {
                    select: {
                        id: true,
                        nome: true,
                        email: true,
                        role: true
                    }
                },
                unidade: true,
                itens: {
                    include: {
                        produto: true
                    }
                },
                pagamento: true
            }
        });

        return res.json(pedido);

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

async function cancelarPedido(req, res) {
    const { id } = req.params;

    try {
        const pedidoExiste = await prisma.pedido.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!pedidoExiste) {
            return res.status(404).json({
                erro: "Pedido não encontrado"
            });
        }

        const pedido = await prisma.pedido.update({
            where: {
                id: Number(id)
            },
            data: {
                status: "CANCELADO"
            },
            include: {
                cliente: {
                    select: {
                        id: true,
                        nome: true,
                        email: true,
                        role: true
                    }
                },
                unidade: true,
                itens: {
                    include: {
                        produto: true
                    }
                },
                pagamento: true
            }
        });

        return res.json(pedido);

    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

module.exports = {
    criarPedido,
    listarPedidos,
    buscarPedido,
    atualizarStatusPedido,
    cancelarPedido
};