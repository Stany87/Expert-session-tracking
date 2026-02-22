const mongoose = require("mongoose");

// each time slot has a date, time, and whether its booked or not
const timeSlotSchema = new mongoose.Schema({
  date: String,
  time: String,
  isBooked: { type: Boolean, default: false },
});

const expertSchema = new mongoose.Schema({
  name: String,
  category: String,
  experience: Number,
  rating: Number,
  bio: String,
  availableSlots: [timeSlotSchema],
});

module.exports = mongoose.model("Expert", expertSchema);
