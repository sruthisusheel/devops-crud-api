const jwt = require("jsonwebtoken");
const { jwtSecret, apiKey } = require("../config/auth");

function authenticate(req, res, next) {

    // Check JWT Token
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {

        const token = authHeader.split(" ")[1];

        try {
            const decoded = jwt.verify(token, jwtSecret);
            req.user = decoded;
            return next();
        } catch (err) {
            return res.status(401).json({
                message: "Invalid JWT Token"
            });
        }
    }

    // Check API Key
    const key = req.headers["x-api-key"];

    if (key && key === apiKey) {
        return next();
    }

    return res.status(401).json({
        message: "Unauthorized"
    });
}

module.exports = authenticate;
