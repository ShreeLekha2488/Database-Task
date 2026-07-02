const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// dns code- to connect mongodb
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Create Express application
const app = express();

// Middleware
app.use(express.json());

// Import Routes
const postRoutes = require("./routes/postRoutes");

app.get("/", (req, res) => {
    res.send("Welcome to MongoDB Backend API");
});

// Routes
app.use("/", postRoutes);

// MongoDB Connection
async function connectDB() {
    try {

        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB Connected Successfully");

        app.listen(process.env.PORT, () => {
            console.log(`Server Running Successfully`);
            console.log(`http://localhost:${process.env.PORT}`);
        });

    } catch (error) {
        console.log("Database Connection Failed");

        console.log(error.message);

    }
}

connectDB();