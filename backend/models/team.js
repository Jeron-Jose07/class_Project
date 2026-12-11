const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    role: {
        type: String,
        enum: [
            "Staff",
            "Manager",
            "Property Manager",
            "Support Staff",
            "Admin"
        ],
        default: "Staff"
    },

    department: {
        type: String,
        enum: [
            "Management",
            "Property",
            "Customer Support",
            "Maintenance"
        ],
        default: "Management"
    }

}, { timestamps: true });

module.exports = mongoose.model("Team", teamSchema);
