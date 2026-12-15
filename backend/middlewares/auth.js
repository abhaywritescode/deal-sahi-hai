const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ 'message': 'You are not logged in.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findOne({ where: {id: decoded.id} });
        if (!user) {
            return res.status(401).json({ 'message': 'You are not logged in.' });
        }
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ 'message': 'Verification failed' });
    }
};