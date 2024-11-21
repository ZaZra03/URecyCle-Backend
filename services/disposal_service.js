const DisposalModel = require('../models/disposal_model');

class DisposalService {
    static async getTotalDisposals() {
        try {
            const count = await DisposalModel.countDocuments();
            return count;
        } catch (err) {
            console.error("Error fetching total disposals:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }

    static async getAllDisposals() {
        try {
            const disposals = await DisposalModel.find();
            return disposals;
        } catch (err) {
            console.error("Error fetching all disposals:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }

    static async getWeeklyDisposals() {
        try {
            // Get the current date
            const currentDate = new Date();

            // Find the most recent Monday (start of the week)
            const currentDay = currentDate.getDay();
            const monday = new Date(currentDate);
            monday.setHours(0, 0, 0, 0); // Reset time to the start of the day
            monday.setDate(currentDate.getDate() - (currentDay === 0 ? 6 : currentDay - 1)); // Adjust to the last Monday

            // Find the start of the next Monday (exclusive end of this week)
            const nextMonday = new Date(monday);
            nextMonday.setDate(monday.getDate() + 7);

            // Query to get weekly disposals between Monday and the next Monday (exclusive)
            const weeklyDisposals = await DisposalModel.aggregate([
                {
                    $match: {
                        createdAt: {
                            $gte: monday, // Start of the week (Monday)
                            $lt: nextMonday, // Start of the next week (exclusive)
                        },
                    },
                },
                {
                    $group: {
                        _id: {
                            dayOfWeek: { $dayOfWeek: "$createdAt" }, // Day of the week
                            wasteType: "$wasteType",
                        },
                        count: { $sum: 1 }, // Count disposals
                    },
                },
                {
                    $sort: { "_id.dayOfWeek": 1 }, // Sort by day of the week
                },
            ]);

            return weeklyDisposals;
        } catch (err) {
            console.error("Error fetching weekly disposals:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }
}

module.exports = DisposalService;
