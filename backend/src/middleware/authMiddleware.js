const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const memoryStore = require('../store/memoryStore');

const protectRoute = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No authorization token provided.'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'renewcred_jwt_secret_2026');

    if (mongoose.connection.readyState === 1) {
      req.user = await User.findById(decoded.id).select('-password');
    } else {
      req.user = { id: 'admin-1', username: 'admin', email: 'admin@renewcred.com', role: 'admin' };
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token: User no longer exists.'
      });
    }

    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. Authorization token signature is invalid or expired.'
    });
  }
};

module.exports = protectRoute;
