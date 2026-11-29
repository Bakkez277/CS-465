const express = require('express'); // Express app
const router = express.Router(); // Router Logic

// Import the route for controllers
const tripsController = require('../controllers/trips');

// Define route for trip endpoints
router
    .route('/trips')
    .get(tripsController.tripsList); // GET method routes tripList

// GET method routes tripsFindByCode
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode);

module.exports = router;