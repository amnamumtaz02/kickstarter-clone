const express = require("express");
const router = express.Router();
const visitorController = require("../controllers/visitorController");

router.get("/projects", visitorController.browseProjects);

router.get("/search", visitorController.searchProjects);

router.get("/project/create", visitorController.startProject);

router.post("/signup", visitorController.signup);

router.post("/login", visitorController.login);

router.get("/project/category", visitorController.selectCategory);

router.get("/project/category/sub-category", visitorController.selectSubCategory);

module.exports = router;