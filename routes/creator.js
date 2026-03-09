const express = require("express");
const router = express.Router();
const creatorController = require("../controllers/creatorController");

router.post("/signup", creatorController.signup);

router.post("/login", creatorController.login);

router.post("/project/create", creatorController.createProject);

router.post("/post/project", creatorController.submitProject);

router.post("/project/story", creatorController.uploadStory);

router.get("/project/collaborators", creatorController.viewCollaborators);

router.delete("/project/delete", creatorController.deleteProject);


module.exports = router;