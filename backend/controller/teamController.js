const Team = require("../models/team");

// ADD TEAM MEMBER
const addTeamMember = async (req, res) => {
    try {
        const { name, email, role, department } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
        }

        const existingMember = await Team.findOne({
            email: email.toLowerCase()
        });

        if (existingMember) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        const member = await Team.create({
            name,
            email,
            role,
            department
        });

        res.status(201).json({
            success: true,
            message: "Team member added successfully",
            data: member
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL TEAM MEMBERS + SEARCH
const getTeamMembers = async (req, res) => {
    try {
        const { search, role, department } = req.query;

        const filter = {};

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { role: { $regex: search, $options: "i" } }
            ];
        }

        if (role) {
            filter.role = role;
        }

        if (department) {
            filter.department = department;
        }

        const members = await Team.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: members.length,
            data: members
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET SINGLE TEAM MEMBER
const getTeamMemberById = async (req, res) => {
    try {
        const member = await Team.findById(req.params.id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            data: member
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE TEAM MEMBER
const updateTeamMember = async (req, res) => {
    try {
        const { name, email, role, department } = req.body;

        const member = await Team.findByIdAndUpdate(
            req.params.id,
            {
                name,
                email,
                role,
                department
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member updated successfully",
            data: member
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.code === 11000
                ? "Email already exists"
                : error.message
        });
    }
};


// DELETE TEAM MEMBER
const deleteTeamMember = async (req, res) => {
    try {
        const member = await Team.findByIdAndDelete(req.params.id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addTeamMember,
    getTeamMembers,
    getTeamMemberById,
    updateTeamMember,
    deleteTeamMember
};
