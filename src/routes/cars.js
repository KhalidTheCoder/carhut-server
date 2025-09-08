const express = require("express");
const {
  getCars,
  createCar,
  getBrands,
  getModels,
} = require("../controllers/carController");

const router = express.Router();

router.get("/", getCars);
router.post("/", createCar);
router.get("/brands", getBrands);
router.get("/models", getModels);

module.exports = router;
