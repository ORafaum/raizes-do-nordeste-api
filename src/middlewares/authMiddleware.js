const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            erro: "Token não informado"
        });
    }

    const [, token] = authHeader.split(" ");

    try {

        const decoded = jwt.verify(
            token,
            "segredo_tcc"
        );

        req.usuario = decoded;

        return next();

    } catch (error) {

        console.log("ERRO JWT:", error.message);

        return res.status(401).json({
            erro: "Token inválido",
            detalhe: error.message
        });

    }
}

module.exports = authMiddleware;
