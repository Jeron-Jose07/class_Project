const express = require("express");
const router = express.Router();

const {addTeamMember,getTeamMembers,getTeamMemberById,updateTeamMember,deleteTeamMember} = require("../controller/teamController");

const authmiddleware = require("../middleware/authmiddleware");

// Add team member
router.post("/add", authmiddleware, addTeamMember);

// Get all team members and search
router.get("/all", authmiddleware, getTeamMembers);

// Get single team member
router.get("/:id", authmiddleware, getTeamMemberById);

// Update team member
router.put("/update/:id", authmiddleware, updateTeamMember);

// Delete team member
router.delete("/delete/:id", authmiddleware, deleteTeamMember);

module.exports = router;
