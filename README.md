# Raízes do Nordeste API

API REST desenvolvida para o projeto final de curso, com o objetivo de gerenciar as operações da rede fictícia de lanchonetes **Raízes do Nordeste**.

O sistema permite cadastro de usuários, autenticação com JWT, controle de perfis de acesso, gerenciamento de produtos, unidades, estoque, pedidos, pagamento simulado e programa de fidelidade.

## Tecnologias utilizadas

* Node.js
* Express
* PostgreSQL
* Prisma ORM
* JWT
* bcrypt
* Swagger
* Postman

## Funcionalidades implementadas

* Cadastro de usuários
* Login com autenticação JWT
* Criptografia de senha com bcrypt
* Controle de acesso por perfil de usuário
* CRUD de produtos
* CRUD de unidades
* CRUD de estoque
* Criação de pedidos
* Simulação de pagamento
* Baixa automática no estoque após pagamento aprovado
* Geração de pontos de fidelidade
* Consulta de fidelidade
* Documentação da API com Swagger

## Perfis de usuário

O sistema possui três perfis principais:

| Perfil    | Permissões                                      |
| --------- | ----------------------------------------------- |
| CLIENTE   | Criar pedidos e consultar fidelidade            |
| ATENDENTE | Consultar pedidos e atualizar status            |
| ADMIN     | Gerenciar produtos, unidades, estoque e pedidos |

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acessar a pasta do projeto

```bash
cd raizes-do-nordeste-api
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o banco de dados

Crie um banco PostgreSQL chamado:

```text
raizes_do_nordeste
```

Depois, crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

```env
DATABASE_URL="postgresql://postgres:SUA_SENHA@localhost:5432/raizes_do_nordeste?schema=public"
```

### 5. Executar as migrations do Prisma

```bash
npx prisma migrate dev
```

### 6. Gerar o Prisma Client

```bash
npx prisma generate
```

### 7. Iniciar o servidor

```bash
node server.js
```

O servidor será iniciado em:

```text
http://localhost:3000
```

## Documentação Swagger

A documentação da API pode ser acessada em:

```text
http://localhost:3000/api-docs
```

## Principais endpoints

### Autenticação

| Método | Endpoint    | Descrição                         |
| ------ | ----------- | --------------------------------- |
| POST   | /auth/login | Realiza login e retorna token JWT |

### Usuários

| Método | Endpoint  | Descrição                |
| ------ | --------- | ------------------------ |
| POST   | /usuarios | Cadastra um novo usuário |

### Produtos

| Método | Endpoint      | Descrição            |
| ------ | ------------- | -------------------- |
| GET    | /produtos     | Lista produtos       |
| GET    | /produtos/:id | Busca produto por ID |
| POST   | /produtos     | Cadastra produto     |
| PUT    | /produtos/:id | Atualiza produto     |
| DELETE | /produtos/:id | Remove produto       |

### Unidades

| Método | Endpoint      | Descrição            |
| ------ | ------------- | -------------------- |
| GET    | /unidades     | Lista unidades       |
| GET    | /unidades/:id | Busca unidade por ID |
| POST   | /unidades     | Cadastra unidade     |
| PUT    | /unidades/:id | Atualiza unidade     |
| DELETE | /unidades/:id | Remove unidade       |

### Estoque

| Método | Endpoint      | Descrição            |
| ------ | ------------- | -------------------- |
| GET    | /estoques     | Lista estoques       |
| GET    | /estoques/:id | Busca estoque por ID |
| POST   | /estoques     | Cadastra estoque     |
| PUT    | /estoques/:id | Atualiza estoque     |
| DELETE | /estoques/:id | Remove estoque       |

### Pedidos

| Método | Endpoint              | Descrição                 |
| ------ | --------------------- | ------------------------- |
| GET    | /pedidos              | Lista pedidos             |
| GET    | /pedidos/:id          | Busca pedido por ID       |
| POST   | /pedidos              | Cria pedido               |
| PATCH  | /pedidos/:id/status   | Atualiza status do pedido |
| PATCH  | /pedidos/:id/cancelar | Cancela pedido            |

### Fidelidade

| Método | Endpoint               | Descrição                     |
| ------ | ---------------------- | ----------------------------- |
| GET    | /fidelidade/:usuarioId | Consulta pontos de fidelidade |

## Exemplo de login

```json
{
  "email": "admin@email.com",
  "senha": "123456"
}
```

Resposta esperada:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Exemplo de criação de pedido

```json
{
  "clienteId": 4,
  "unidadeId": 4,
  "canalPedido": "APP",
  "itens": [
    {
      "produtoId": 2,
      "quantidade": 2
    }
  ]
}
```

## Fluxo principal do sistema

```text
Usuário faz login
↓
Cliente cria pedido
↓
Sistema verifica estoque
↓
Sistema simula pagamento
↓
Se aprovado, estoque é reduzido
↓
Cliente recebe pontos de fidelidade
↓
Atendente/Admin atualiza status do pedido
```

## Observações

* O pagamento é simulado por meio de lógica mock.
* As senhas são armazenadas criptografadas.
* As rotas protegidas exigem token JWT.
* Algumas rotas exigem perfil ADMIN ou ATENDENTE.
* O arquivo `.env` não deve ser enviado para o GitHub.
