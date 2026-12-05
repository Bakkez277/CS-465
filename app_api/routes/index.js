const express = require('express'); // Express app
const router = express.Router(); // Router Logic

// Import the route for controllers
const tripsController = require('../controllers/trips');

// Define route for trip endpoints
router
    .route('/trips')
    .get(tripsController.tripsList) // GET method routes tripList
    .post(tripsController.tripsAddTrip); // Post Method Adds a Trip

// GET method routes tripsFindByCode
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip);

module.exports = router;