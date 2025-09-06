const { carsCollection } = require("../config/db");

// GET all cars
async function getCars(req, res) {
  try {
    let query = {};

    if (req.query.brand) {
      query.brand = { $regex: new RegExp(req.query.brand, "i") };
    }

    const cars = await carsCollection.find(query).toArray();
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: "Error fetching cars", error: err });
  }
}

// POST new car
async function createCar(req, res) {
  try {
    const result = await carsCollection.insertOne(req.body);
    res.json({ insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ message: "Error saving car", error: err });
  }
}

module.exports = { getCars, createCar };
