const Expert = require("../models/Expert");

// get all experts with pagination, search, and filter
const getExperts = async (req, res) => {
    try {
        let page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 6;
        let skip = (page - 1) * limit;

        // build a filter object
        let filter = {};

        // search by name (case insensitive)
        if (req.query.search) {
            filter.name = { $regex: req.query.search, $options: "i" };
        }

        // filter by category
        if (req.query.category) {
            filter.category = req.query.category;
        }

        let experts = await Expert.find(filter).skip(skip).limit(limit);
        let total = await Expert.countDocuments(filter);

        res.json({
            experts,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// get one expert by id
const getExpertById = async (req, res) => {
    try {
        let expert = await Expert.findById(req.params.id);
        if (!expert) {
            return res.status(404).json({ message: "Expert not found" });
        }
        res.json(expert);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

module.exports = { getExperts, getExpertById };
