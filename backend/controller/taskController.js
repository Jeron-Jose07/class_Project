const Task = require("../models/task");
const Project = require("../models/project");

// Add Task To Project
const addTask = async (req, res, next) => {
    try {
        const {
            projectId,
            title,
            description,
            assignedTo,
            priority,
            status,
            dueDate
        } = req.body;

        if (!projectId || !title || !description || !assignedTo || !dueDate) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const task = await Task.create({
            projectId,
            title,
            description,
            assignedTo,
            priority,
            status,
            dueDate,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task added to project successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// Get All Tasks
const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find()
            .populate("projectId", "name location")
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


// Get Tasks By Project
const getTasksByProject = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.projectId);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const tasks = await Task.find({
            projectId: req.params.projectId
        }).populate("createdBy", "name email");

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


// Get Single Task
const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate("projectId", "name location");

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// Update Task
const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// Delete Task
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    addTask,
    getTasks,
    getTasksByProject,
    getTaskById,
    updateTask,
    deleteTask
};