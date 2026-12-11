const express = require("express");

const router = express.Router();

const {
  addProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

// Authentication required
router.use(authmiddleware);

// Admin only
router.post("/add", authorizedrole("admin"), addProject);

router.get("/all", authorizedrole("admin"), getProjects);

router.get("/:id", authorizedrole("admin"), getProjectById);

router.put("/update/:id", authorizedrole("admin"), updateProject);

router.delete("/delete/:id", authorizedrole("admin"), deleteProject);

module.exports = router;