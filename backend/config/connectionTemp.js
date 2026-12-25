const mongoose = require("mongoose")

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.CONNECTION_STRING)
        console.log("MongoDB connected successfully...")
    }
    catch (err) {
        console.log("Database connection failed:", err.message)
        throw err
    }
}

module.exports = connectDb