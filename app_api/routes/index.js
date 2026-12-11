const express = require('express');
const router = express.Router();

// Import controllers
const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

const jwt = require('jsonwebtoken'); // Enable JSON Web Tokens

// Method to authenticate JWT
function authenticateJWT(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    console.log('Authorization header missing');
    return res.status(401).json({
      message: 'Authorization header required'
    });
  }

  const parts = authHeader.split(' ');

  if (parts.length !== 2 || parts[0] !== 'Bearer' || !parts[1]) {
    return res.status(401).json({
      message: 'Invalid authorization header'
    });
  }

  const token = parts[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      console.log('JWT verification failed:', err.message);

      return res.status(401).json({
        message: 'Token validation failed'
      });
    }

    req.auth = decoded;

    next();
  });
}

// Authentication routes
router.route('/register').post(authController.register);
router.route('/login').post(authController.login);

// Trip routes
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(authenticateJWT, tripsController.tripsAddTrip);

// Individual trip routes
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip)
    .delete(authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;