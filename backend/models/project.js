const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        location: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        manager: {
            type: String,
            required: true
        },
        category: {
            type: String,
            enum: ["Development", "Maintenance", "Documentation", "Renovation"],
            default: "Development"
        },
        priority: {
            type: String,
            enum: ["High", "Medium", "Low"],
            default: "Medium"
        },
        status: {
            type: String,
            enum: ["Pending", "In Progress", "Completed"],
            default: "Pending"
        },
        progress: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        },
        deadline: {
            type: Date,
            required: true
        },
        members: {
            type: Number,
            min: 1,
            default: 1
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);