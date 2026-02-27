/**
 * Middleware: requireAuth
 * If the user is not logged in, block the request.
 * If logged in, continue to the next route handler.
 */

function requireAuth(req, res, next) {
    if (!req.session || !req.session.userId) {
        return res.status(401).json({
            ok: false,
            message: "Not authenticated. Please log in."
        });
    }

    next();
}

module.exports = requireAuth;