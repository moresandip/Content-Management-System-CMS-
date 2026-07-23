const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const memoryStore = require('../store/memoryStore');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'renewcred_jwt_secret_2026', {
    expiresIn: '7d'
  });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email/username and password.'
      });
    }

    let userObj = null;
    let isMatch = false;

    if (mongoose.connection.readyState === 1) {
      const dbUser = await User.findOne({
        $or: [{ email: email.toLowerCase() }, { username: email.toLowerCase() }]
      });
      if (dbUser) {
        isMatch = await dbUser.comparePassword(password);
        if (isMatch) {
          userObj = {
            id: dbUser._id,
            username: dbUser.username,
            email: dbUser.email,
            role: dbUser.role
          };
        }
      }
    } else {
      // Memory Store Fallback
      const memUser = memoryStore.findUserByEmailOrUsername(email);
      if (memUser && (password === 'Admin123!' || password === 'admin')) {
        isMatch = true;
        userObj = {
          id: memUser._id,
          username: memUser.username,
          email: memUser.email,
          role: memUser.role
        };
      }
    }

    if (!userObj || !isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Default: admin@renewcred.com / Admin123!'
      });
    }

    const token = generateToken(userObj.id);

    return res.status(200).json({
      success: true,
      token,
      user: userObj
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during authentication.'
    });
  }
};

exports.getMe = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: {
        id: req.user._id || req.user.id || 'admin-1',
        username: req.user.username || 'admin',
        email: req.user.email || 'admin@renewcred.com',
        role: req.user.role || 'admin'
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve profile.'
    });
  }
};
