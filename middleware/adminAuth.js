const jwt = require('jsonwebtoken');
const config = require('config');
const auth = require('./auth');
const User = require('../models/User');

module.exports = async function (req, res, next) {
  console.log('AdminAuth: Starting admin verification for route:', req.path);
  // First verify auth
  auth(req, res, async (err) => {
    if (err) {
      console.log('AdminAuth: Auth error:', err.message);
      return next(err);
    }

    try {
      console.log('AdminAuth: Fetching user by ID:', req.user.id);
      const user = await User.findById(req.user.id).select('-password');
      console.log('AdminAuth: User fetched:', user ? user.email : 'null');
      if (!user) {
        console.log('AdminAuth: No user found, returning 401');
        return res.status(401).json({ msg: 'No user found' });
      }

      console.log('AdminAuth: User isAdmin:', user.isAdmin);
      if (!user.isAdmin) {
        console.log('AdminAuth: User not admin, returning 403');
        return res.status(403).json({ msg: 'Admin access required' });
      }

      req.user = user;
      console.log('AdminAuth: Admin verified, proceeding');
      next();
    } catch (err) {
      console.error('AdminAuth: Error in user fetch:', err.message);
      res.status(500).send('Server error');
    }
  });
};