function roleMiddleware(rolesPermitidas) {
    return (req, res, next) => {
        const usuario = req.usuario;

        if (!usuario) {
            return res.status(401).json({
                erro: "Usuário não autenticado"
            });
        }

        if (!rolesPermitidas.includes(usuario.role)) {
            return res.status(403).json({
                erro: "Acesso negado"
            });
        }

        return next();
    };
}

module.exports = roleMiddleware;