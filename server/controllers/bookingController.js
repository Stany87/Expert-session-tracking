const Booking = require("../models/Booking");
const Expert = require("../models/Expert");
const { validationResult } = require("express-validator");

// create a new booking
const createBooking = async (req, res) => {
    try {
        // check for validation errors
        let errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        let { expertId, name, email, phone, date, timeSlot, notes } = req.body;

        // use findOneAndUpdate to atomically mark the slot as booked
        // this prevents two people from booking the same slot at the same time
        let result = await Expert.findOneAndUpdate(
            {
                _id: expertId,
                "availableSlots.date": date,
                "availableSlots.time": timeSlot,
                "availableSlots.isBooked": false,
            },
            {
                $set: { "availableSlots.$.isBooked": true },
            },
            { new: true }
        );

        // if result is null, the slot was already booked or doesnt exist
        if (!result) {
            return res.status(400).json({
                message: "This slot is already booked or does not exist",
            });
        }

        // create the booking record
        let booking = new Booking({
            expertId,
            expertName: result.name,
            name,
            email,
            phone,
            date,
            timeSlot,
            notes,
            status: "pending",
        });

        await booking.save();

        // emit a socket event so other users see the slot is now taken
        let io = req.app.get("io");
        io.emit("slotBooked", {
            expertId,
            date,
            timeSlot,
        });

        res.status(201).json({ message: "Booking created!", booking });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// update booking status
const updateBookingStatus = async (req, res) => {
    try {
        let { status } = req.body;

        if (!["pending", "confirmed", "completed"].includes(status)) {
            return res.status(400).json({ message: "Invalid status value" });
        }

        let booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        res.json({ message: "Status updated", booking });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// get bookings by email
const getBookingsByEmail = async (req, res) => {
    try {
        let email = req.query.email;
        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        let bookings = await Booking.find({ email }).sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

module.exports = { createBooking, updateBookingStatus, getBookingsByEmail };
