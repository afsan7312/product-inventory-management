const jwt = require('jsonwebtoken');
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "No token, authorization denied" });
    }

    const token = authHeader.split(' ')[1]; // 'Bearer <token>' la irundhu token-a mattum edukum

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: "Token is not valid" });
        }
        req.user = decoded; // Token-la iruka user details-ah request-la add pannum
        next(); // Ellaam ok-na adutha step-ku poga vidum
    });
};

module.exports = verifyToken;
