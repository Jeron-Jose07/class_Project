const express = require("express");
const router = express.Router();

const {addTask,getTasks,getTasksByProject,getTaskById,updateTask,deleteTask} = require("../controller/taskController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/authorizedrole");

router.use(authmiddleware);
router.use(authorizedrole("admin"));

router.post("/add", addTask);
router.get("/all", getTasks);
router.get("/project/:projectId", getTasksByProject);
router.get("/:id", getTaskById);
router.put("/update/:id", updateTask);
router.delete("/delete/:id", deleteTask);

module.exports = router;