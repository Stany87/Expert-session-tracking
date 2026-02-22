const mongoose = require("mongoose");
require("dotenv").config();
const Expert = require("./models/Expert");

// sample expert data
let experts = [
    {
        name: "Dr. Sarah Johnson",
        category: "Health",
        experience: 12,
        rating: 4.8,
        bio: "Specialist in general medicine with 12 years of experience.",
        availableSlots: [
            { date: "2026-02-23", time: "09:00 AM", isBooked: false },
            { date: "2026-02-23", time: "10:00 AM", isBooked: false },
            { date: "2026-02-23", time: "11:00 AM", isBooked: false },
            { date: "2026-02-23", time: "02:00 PM", isBooked: false },
            { date: "2026-02-24", time: "09:00 AM", isBooked: false },
            { date: "2026-02-24", time: "10:00 AM", isBooked: false },
            { date: "2026-02-24", time: "03:00 PM", isBooked: false },
            { date: "2026-02-25", time: "11:00 AM", isBooked: false },
            { date: "2026-02-25", time: "01:00 PM", isBooked: false },
        ],
    },
    {
        name: "John Miller",
        category: "Finance",
        experience: 8,
        rating: 4.5,
        bio: "Financial advisor helping people manage their investments.",
        availableSlots: [
            { date: "2026-02-23", time: "10:00 AM", isBooked: false },
            { date: "2026-02-23", time: "11:00 AM", isBooked: false },
            { date: "2026-02-23", time: "03:00 PM", isBooked: false },
            { date: "2026-02-24", time: "09:00 AM", isBooked: false },
            { date: "2026-02-24", time: "02:00 PM", isBooked: false },
            { date: "2026-02-25", time: "10:00 AM", isBooked: false },
            { date: "2026-02-25", time: "04:00 PM", isBooked: false },
        ],
    },
    {
        name: "Emily Chen",
        category: "Technology",
        experience: 6,
        rating: 4.7,
        bio: "Full stack developer and tech consultant.",
        availableSlots: [
            { date: "2026-02-23", time: "09:00 AM", isBooked: false },
            { date: "2026-02-23", time: "01:00 PM", isBooked: false },
            { date: "2026-02-24", time: "10:00 AM", isBooked: false },
            { date: "2026-02-24", time: "11:00 AM", isBooked: false },
            { date: "2026-02-24", time: "03:00 PM", isBooked: false },
            { date: "2026-02-25", time: "09:00 AM", isBooked: false },
            { date: "2026-02-25", time: "02:00 PM", isBooked: false },
        ],
    },
    {
        name: "Michael Brown",
        category: "Legal",
        experience: 15,
        rating: 4.9,
        bio: "Experienced lawyer specializing in corporate law.",
        availableSlots: [
            { date: "2026-02-23", time: "10:00 AM", isBooked: false },
            { date: "2026-02-23", time: "02:00 PM", isBooked: false },
            { date: "2026-02-23", time: "04:00 PM", isBooked: false },
            { date: "2026-02-24", time: "09:00 AM", isBooked: false },
            { date: "2026-02-24", time: "01:00 PM", isBooked: false },
            { date: "2026-02-25", time: "10:00 AM", isBooked: false },
            { date: "2026-02-25", time: "03:00 PM", isBooked: false },
        ],
    },
    {
        name: "Lisa Wang",
        category: "Health",
        experience: 10,
        rating: 4.6,
        bio: "Nutritionist and wellness coach.",
        availableSlots: [
            { date: "2026-02-23", time: "09:00 AM", isBooked: false },
            { date: "2026-02-23", time: "11:00 AM", isBooked: false },
            { date: "2026-02-24", time: "10:00 AM", isBooked: false },
            { date: "2026-02-24", time: "02:00 PM", isBooked: false },
            { date: "2026-02-24", time: "04:00 PM", isBooked: false },
            { date: "2026-02-25", time: "09:00 AM", isBooked: false },
            { date: "2026-02-25", time: "01:00 PM", isBooked: false },
        ],
    },
    {
        name: "David Kim",
        category: "Technology",
        experience: 9,
        rating: 4.4,
        bio: "Cloud computing and DevOps expert.",
        availableSlots: [
            { date: "2026-02-23", time: "10:00 AM", isBooked: false },
            { date: "2026-02-23", time: "03:00 PM", isBooked: false },
            { date: "2026-02-24", time: "09:00 AM", isBooked: false },
            { date: "2026-02-24", time: "11:00 AM", isBooked: false },
            { date: "2026-02-25", time: "10:00 AM", isBooked: false },
            { date: "2026-02-25", time: "02:00 PM", isBooked: false },
            { date: "2026-02-25", time: "04:00 PM", isBooked: false },
        ],
    },
    {
        name: "Amanda Torres",
        category: "Finance",
        experience: 11,
        rating: 4.7,
        bio: "Tax consultant and accounting professional.",
        availableSlots: [
            { date: "2026-02-23", time: "09:00 AM", isBooked: false },
            { date: "2026-02-23", time: "01:00 PM", isBooked: false },
            { date: "2026-02-24", time: "10:00 AM", isBooked: false },
            { date: "2026-02-24", time: "03:00 PM", isBooked: false },
            { date: "2026-02-25", time: "11:00 AM", isBooked: false },
            { date: "2026-02-25", time: "02:00 PM", isBooked: false },
        ],
    },
    {
        name: "Robert Davis",
        category: "Legal",
        experience: 20,
        rating: 5.0,
        bio: "Senior attorney with expertise in intellectual property.",
        availableSlots: [
            { date: "2026-02-23", time: "10:00 AM", isBooked: false },
            { date: "2026-02-23", time: "11:00 AM", isBooked: false },
            { date: "2026-02-23", time: "02:00 PM", isBooked: false },
            { date: "2026-02-24", time: "09:00 AM", isBooked: false },
            { date: "2026-02-24", time: "01:00 PM", isBooked: false },
            { date: "2026-02-25", time: "10:00 AM", isBooked: false },
        ],
    },
    {
        name: "Priya Patel",
        category: "Health",
        experience: 7,
        rating: 4.3,
        bio: "Physiotherapist and rehabilitation expert.",
        availableSlots: [
            { date: "2026-02-23", time: "09:00 AM", isBooked: false },
            { date: "2026-02-23", time: "12:00 PM", isBooked: false },
            { date: "2026-02-24", time: "10:00 AM", isBooked: false },
            { date: "2026-02-24", time: "02:00 PM", isBooked: false },
            { date: "2026-02-25", time: "09:00 AM", isBooked: false },
            { date: "2026-02-25", time: "03:00 PM", isBooked: false },
        ],
    },
    {
        name: "James Wilson",
        category: "Technology",
        experience: 14,
        rating: 4.8,
        bio: "Cybersecurity specialist and IT consultant.",
        availableSlots: [
            { date: "2026-02-23", time: "11:00 AM", isBooked: false },
            { date: "2026-02-23", time: "03:00 PM", isBooked: false },
            { date: "2026-02-24", time: "09:00 AM", isBooked: false },
            { date: "2026-02-24", time: "02:00 PM", isBooked: false },
            { date: "2026-02-25", time: "10:00 AM", isBooked: false },
            { date: "2026-02-25", time: "01:00 PM", isBooked: false },
            { date: "2026-02-25", time: "04:00 PM", isBooked: false },
        ],
    },
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        // clear old data
        await Expert.deleteMany({});
        console.log("Cleared old experts");

        // insert new data
        await Expert.insertMany(experts);
        console.log("Added 10 experts with time slots");

        mongoose.connection.close();
        console.log("Done! Database seeded.");
    } catch (err) {
        console.log("Error seeding database:", err.message);
        process.exit(1);
    }
}

seedDatabase();
