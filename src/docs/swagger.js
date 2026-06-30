const swaggerDocument = {
    openapi: "3.0.0",
    info: {
        title: "Raízes do Nordeste API",
        version: "1.0.0",
        description: "API REST para gerenciamento de usuários, produtos, unidades, estoque, pedidos, pagamentos e fidelidade da rede Raízes do Nordeste."
    },
    servers: [
        {
            url: "http://localhost:3000",
            description: "Servidor local"
        }
    ],
    tags: [
        { name: "Autenticação" },
        { name: "Usuários" },
        { name: "Produtos" },
        { name: "Unidades" },
        { name: "Estoque" },
        { name: "Pedidos" },
        { name: "Fidelidade" }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT"
            }
        }
    },
    paths: {
        "/usuarios": {
            post: {
                tags: ["Usuários"],
                summary: "Cadastrar usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                nome: "Cliente Teste",
                                email: "cliente@email.com",
                                senha: "123456",
                                role: "CLIENTE"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário cadastrado com sucesso"
                    },
                    400: {
                        description: "E-mail já cadastrado"
                    }
                }
            }
        },

        "/auth/login": {
            post: {
                tags: ["Autenticação"],
                summary: "Realizar login",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                email: "admin@email.com",
                                senha: "123456"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Login realizado com sucesso, retornando token JWT"
                    },
                    401: {
                        description: "Credenciais inválidas"
                    }
                }
            }
        },

        "/produtos": {
            get: {
                tags: ["Produtos"],
                summary: "Listar produtos",
                responses: {
                    200: {
                        description: "Lista de produtos"
                    }
                }
            },
            post: {
                tags: ["Produtos"],
                summary: "Cadastrar produto",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                nome: "Bolo de Rolo",
                                descricao: "Doce tradicional pernambucano",
                                preco: 25.9
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Produto cadastrado com sucesso"
                    },
                    403: {
                        description: "Acesso negado"
                    }
                }
            }
        },

        "/produtos/{id}": {
            get: {
                tags: ["Produtos"],
                summary: "Buscar produto por ID",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: {
                        description: "Produto encontrado"
                    },
                    404: {
                        description: "Produto não encontrado"
                    }
                }
            },
            put: {
                tags: ["Produtos"],
                summary: "Atualizar produto",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                nome: "Bolo de Rolo Premium",
                                descricao: "Versão especial",
                                preco: 35.9
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Produto atualizado"
                    },
                    403: {
                        description: "Acesso negado"
                    }
                }
            },
            delete: {
                tags: ["Produtos"],
                summary: "Remover produto",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: {
                        description: "Produto removido"
                    },
                    403: {
                        description: "Acesso negado"
                    }
                }
            }
        },

        "/unidades": {
            get: {
                tags: ["Unidades"],
                summary: "Listar unidades",
                responses: {
                    200: {
                        description: "Lista de unidades"
                    }
                }
            },
            post: {
                tags: ["Unidades"],
                summary: "Cadastrar unidade",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                nome: "Raízes do Nordeste - Centro",
                                cidade: "Curitiba"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Unidade cadastrada"
                    }
                }
            }
        },

        "/estoques": {
            get: {
                tags: ["Estoque"],
                summary: "Listar estoques",
                responses: {
                    200: {
                        description: "Lista de estoques"
                    }
                }
            },
            post: {
                tags: ["Estoque"],
                summary: "Cadastrar estoque",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                produtoId: 2,
                                unidadeId: 4,
                                quantidade: 50
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Estoque cadastrado"
                    }
                }
            }
        },

        "/pedidos": {
            get: {
                tags: ["Pedidos"],
                summary: "Listar pedidos",
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: "Lista de pedidos"
                    }
                }
            },
            post: {
                tags: ["Pedidos"],
                summary: "Criar pedido",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                clienteId: 4,
                                unidadeId: 4,
                                canalPedido: "APP",
                                itens: [
                                    {
                                        produtoId: 2,
                                        quantidade: 2
                                    }
                                ]
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Pedido criado"
                    },
                    409: {
                        description: "Estoque insuficiente"
                    }
                }
            }
        },

        "/pedidos/{id}/status": {
            patch: {
                tags: ["Pedidos"],
                summary: "Atualizar status do pedido",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            example: {
                                status: "EM_PREPARO"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Status atualizado"
                    }
                }
            }
        },

        "/pedidos/{id}/cancelar": {
            patch: {
                tags: ["Pedidos"],
                summary: "Cancelar pedido",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: {
                        description: "Pedido cancelado"
                    }
                }
            }
        },

        "/fidelidade/{usuarioId}": {
            get: {
                tags: ["Fidelidade"],
                summary: "Consultar pontos de fidelidade",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "usuarioId",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: {
                        description: "Dados de fidelidade encontrados"
                    },
                    404: {
                        description: "Fidelidade não encontrada"
                    }
                }
            }
        }
    }
};

module.exports = swaggerDocument;
