const jwt = require('jsonwebtoken');
const UserServices = require('../services/user_service');

async function authMiddleware(req, res, next) {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ status: false, error: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await UserServices.getUserById(decoded._id); // Fetch user from database
        if (!req.user) {
            return res.status(401).json({ status: false, error: 'Invalid token' });
        }

        next();
    } catch (err) {
        console.error('Error in authMiddleware:', err);
        res.status(401).json({ status: false, error: 'Unauthorized' });
    }
}

module.exports = authMiddleware;
