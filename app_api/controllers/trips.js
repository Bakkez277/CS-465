const mongoose = require('mongoose');

// Register model
const Trip = require('../models/travlr'); // Register Model
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsList = async (req, res) => {
  const q = await Model
    .find({})
    .exec();

  // Uncomment the following line to show results of query
  // on the console
  // console.log(q);

  if (!q) {
    // Database returned no data
    return res
      .status(404)
      .json(err);
  } else {
    // Return results trip list
    return res
      .status(200)
      .json(q);
  }
};

// GET one trip by code
const tripsFindByCode = async (req, res) => {
    const q = await Trip
        .find({ 'code': req.params.tripCode })
        .exec();

    if (!q) {
        return res.status(404).json({
            "message": "Trip not found"
        });
    }

    return res.status(200).json(q);
};

module.exports = {
  tripsList,
  tripsFindByCode
};