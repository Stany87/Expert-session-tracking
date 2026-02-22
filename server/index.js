const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const expertRoutes = require("./routes/expertRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

let app = express();
let server = http.createServer(app);

// set up socket.io
let io = new Server(server, {
    cors: {
        origin: "*",
    },
});

// middleware
app.use(cors());
app.use(express.json());

// store io so controllers can use it
app.set("io", io);

// routes
app.use("/api/experts", expertRoutes);
app.use("/api/bookings", bookingRoutes);

// socket connection
io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// connect to mongodb and start server
let PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB");
        server.listen(PORT, () => {
            console.log("Server running on port " + PORT);
        });
    })
    .catch((err) => {
        console.log("Could not connect to MongoDB:", err.message);
    });
