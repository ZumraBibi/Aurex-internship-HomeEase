const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 1. Login user check karne ka middleware
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// 2. Sirf Admin check karne ka middleware
const admin = (req, res, next) => {
  if (req.user && (req.user.isAdmin || req.user.role === 'admin')) {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

// 3. Admin ya Provider dono ko allow karne ka middleware
const adminOrProvider = (req, res, next) => {
  if (
    req.user &&
    (req.user.isAdmin || req.user.role === 'admin' || req.user.role === 'provider')
  ) {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as admin or provider' });
  }
};

module.exports = { protect, admin, adminOrProvider };
