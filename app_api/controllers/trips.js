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

// POST /trips - Adds a new Trip
const tripsAddTrip = async (req, res) => {
  console.log('BODY:', req.body);

  try {
    const newTrip = new Trip({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });

    const result = await newTrip.save();

    return res.status(201).json(result);

  } catch (err) {
    console.error(err);
    return res.status(400).json(err);
  }
};

// PUT: /trips/:tripCode - Adds a new Trip 
// Regardless of outcome, response must include HTML status code 
// and JSON message to the requesting client 
const tripsUpdateTrip = async(req, res) => { 
 
    // Uncomment for debugging 
    console.log(req.params); 
    console.log(req.body); 
 
    const q = await Model 
        .findOneAndUpdate( 
            { 'code' : req.params.tripCode }, 
            { 
                code: req.body.code, 
                name: req.body.name, 
                length: req.body.length, 
                start: req.body.start, 
                resort: req.body.resort, 
                perPerson: req.body.perPerson, 
                image: req.body.image, 
                description: req.body.description 
            }  
        ) 
        .exec(); 
         
        if(!q) 
        { // Database returned no data 
            return res 
                .status(400) 
                .json(err); 
 
        } else { // Return resulting updated trip 
            return res 
                .status(201) 
                .json(q); 
        }     
                
        // Uncomment the following line to show results of operation 
        // on the console 
        // console.log(q); 
}; 

const tripsDeleteTrip = async (req, res) => {
  try {
    const result = await Trip.findOneAndDelete({
      code: req.params.tripCode
    });

    if (!result) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(200).json({
      message: 'Trip deleted successfully'
    });

  } catch (err) {
    return res.status(500).json(err);
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};

