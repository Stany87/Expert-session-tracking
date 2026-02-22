const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    expertId: { type: mongoose.Schema.Types.ObjectId, ref: "Expert" },
    expertName: String,
    name: String,
    email: String,
    phone: String,
    date: String,
    timeSlot: String,
    notes: String,
    status: {
        type: String,
        enum: ["pending", "confirmed", "completed"],
        default: "pending",
    },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Booking", bookingSchema);
