const mongoose = require("mongoose")

const connectDB = async ()=> {
    await mongoose.connect(process.env.MONGO);
    console.log("MongoDb connected")
}

module.exports = connectDB;