const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const {
    createBooking,
    updateBookingStatus,
    getBookingsByEmail,
} = require("../controllers/bookingController");

// validation rules for creating a booking
let bookingValidation = [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("phone").notEmpty().withMessage("Phone is required"),
    body("date").notEmpty().withMessage("Date is required"),
    body("timeSlot").notEmpty().withMessage("Time slot is required"),
    body("expertId").notEmpty().withMessage("Expert ID is required"),
];

router.post("/", bookingValidation, createBooking);
router.patch("/:id/status", updateBookingStatus);
router.get("/", getBookingsByEmail);

module.exports = router;
