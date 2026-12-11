const express = require("express");
const router = express.Router();

const {addProject,getProjects,getProjectById,updateProject,deleteProject} = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

router.use(authmiddleware);
router.use(authorizedrole("admin"));

router.post("/add", addProject);
router.get("/all", getProjects);
router.get("/:id", getProjectById);
router.put("/update/:id", updateProject);
router.delete("/delete/:id", deleteProject);

module.exports = router;