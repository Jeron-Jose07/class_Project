const Project = require("../models/project");
const Task = require("../models/task");

// Add Project
const addProject = async (req, res, next) => {
    try {
        const {
            name,
            location,
            description,
            manager,
            category,
            priority,
            status,
            progress,
            deadline,
            members
        } = req.body;

        if (!name || !location || !description || !manager || !deadline) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const project = await Project.create({
            name,
            location,
            description,
            manager,
            category,
            priority,
            status,
            progress,
            deadline,
            members,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        next(error);
    }
};


// Get All Projects With Tasks
const getProjects = async (req, res, next) => {
    try {
        const projects = await Project.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 })
            .lean();

        const projectIds = projects.map(project => project._id);

        const tasks = await Task.find({
            projectId: { $in: projectIds }
        }).lean();

        const result = projects.map(project => ({
            ...project,
            tasks: tasks.filter(
                task => task.projectId.toString() === project._id.toString()
            )
        }));

        res.status(200).json({
            success: true,
            count: result.length,
            data: result
        });

    } catch (error) {
        next(error);
    }
};


// Get Single Project With Tasks
const getProjectById = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate("createdBy", "name email")
            .lean();

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const tasks = await Task.find({
            projectId: project._id
        }).lean();

        res.status(200).json({
            success: true,
            data: {
                ...project,
                tasks
            }
        });

    } catch (error) {
        next(error);
    }
};


// Update Project
const updateProject = async (req, res, next) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });

    } catch (error) {
        next(error);
    }
};


// Delete Project And Its Tasks
const deleteProject = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        await Task.deleteMany({ projectId: project._id });
        await project.deleteOne();

        res.status(200).json({
            success: true,
            message: "Project and its tasks deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    addProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};