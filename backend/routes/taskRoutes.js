const express = require("express");
const router = express.Router();

const {
    addTask,
    getTasks,
    updateTask,
    deleteTask
} = require("../controller/taskController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/add", authmiddleware, addTask);

router.get("/all", authmiddleware, getTasks);

router.put("/update/:id", authmiddleware, updateTask);

router.delete("/delete/:id", authmiddleware, deleteTask);

module.exports = router;
