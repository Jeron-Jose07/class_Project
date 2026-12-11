const Project = require("../models/project");

// ADD PROJECT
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
      members,
    } = req.body;

    if (
      !name ||
      !location ||
      !description ||
      !manager ||
      !deadline
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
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
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Project added successfully",
      data: project,
    });

  } catch (error) {
    next(error);
  }
};


// GET ALL PROJECTS
const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });

  } catch (error) {
    next(error);
  }
};


// GET PROJECT BY ID
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      data: project,
    });

  } catch (error) {
    next(error);
  }
};


// UPDATE PROJECT
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: project,
    });

  } catch (error) {
    next(error);
  }
};


// DELETE PROJECT
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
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
  deleteProject,
};