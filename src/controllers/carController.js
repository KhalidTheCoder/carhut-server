const { carsCollection } = require("../config/db");

// GET all cars
async function getCars(req, res) {
  try {
    let query = {};

    if (req.query.brand) {
      query.brand = { $regex: new RegExp(`^${req.query.brand.trim()}$`, "i") };
    }

    if (req.query.model) {
      query.model = { $regex: new RegExp(`^${req.query.model.trim()}$`, "i") };
    }

    if (req.query.type && req.query.type.toLowerCase() !== "all") {
      query.condition = {
        $regex: new RegExp(`^${req.query.type.trim()}$`, "i"),
      };
    }

    const cars = await carsCollection.find(query).toArray();
    res.json(cars);
  } catch (err) {
    console.error("Error fetching cars:", err);
    res.status(500).json({ message: "Error fetching cars" });
  }
}

// Get unique brands
async function getBrands(req, res) {
  try {
    const brands = await carsCollection
      .aggregate([
        { $group: { _id: "$brand" } },
        { $project: { _id: 0, brand: "$_id" } },
      ])
      .toArray();

    res.json(brands.map((b) => b.brand));
  } catch (err) {
    res.status(500).json({ message: "Error fetching brands", error: err });
  }
}

// Get models for a given brand
async function getModels(req, res) {
  try {
    const { brand } = req.query;
    if (!brand) return res.status(400).json({ message: "Brand required" });

    const models = await carsCollection
      .aggregate([
        { $match: { brand } },
        { $group: { _id: "$model" } },
        { $project: { _id: 0, model: "$_id" } },
      ])
      .toArray();

    res.json(models.map((m) => m.model));
  } catch (err) {
    res.status(500).json({ message: "Error fetching models", error: err });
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

module.exports = { getCars, createCar, getBrands, getModels };
