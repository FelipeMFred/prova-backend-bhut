const express = require("express");
const router = express.Router();

const carController = require("../controllers/carController");
const logController = require("../controllers/logController");

router.get("/car", carController.getCars);
router.post("/car", carController.createCar);
router.get("/logs", logController.getLogs);

module.exports = router;