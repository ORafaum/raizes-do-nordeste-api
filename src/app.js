const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./docs/swagger");

const usuarioRoutes = require("./routes/usuarioRoutes");
const authRoutes = require("./routes/authRoutes");
const produtoRoutes = require("./routes/produtoRoutes");
const unidadeRoutes = require("./routes/unidadeRoutes");
const estoqueRoutes = require("./routes/estoqueRoutes");
const pedidoRoutes = require("./routes/pedidoRoutes");
const fidelidadeRoutes = require("./routes/fidelidadeRoutes");

const app = express();

app.use(express.json());

app.use("/usuarios", usuarioRoutes);
app.use("/auth", authRoutes);
app.use("/produtos", produtoRoutes);
app.use("/unidades", unidadeRoutes);
app.use("/estoques", estoqueRoutes);
app.use("/pedidos", pedidoRoutes);
app.use("/fidelidade", fidelidadeRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

module.exports = app;