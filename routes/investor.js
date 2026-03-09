const express = require("express");
const router = express.Router();
const investorController = require("../controllers/investorController");

router.post("/signup", investorController.signup);

router.post("/login", investorController.login);

router.get("/projects", investorController.browseProjects);

router.post("/payment", investorController.makePayment);

module.exports = router;