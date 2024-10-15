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
    
            // Calculate the day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
            const currentDay = currentDate.getDay();
    
            let monday;
            if (currentDay === 1) {
                // If today is already Monday, set monday as today
                monday = new Date(currentDate);
            } else {
                // Find the most recent Monday
                monday = new Date(currentDate);
                monday.setDate(currentDate.getDate() - (currentDay === 0 ? 6 : currentDay - 1));
            }
    
            // Find the upcoming Sunday (end of the week)
            const sunday = new Date(monday);
            sunday.setDate(monday.getDate() + 6);
    
            // Query to get weekly disposals between Monday and Sunday
            const weeklyDisposals = await DisposalModel.aggregate([
                {
                    $match: {
                        createdAt: {
                            $gte: monday, // Start of the week (Monday)
                            $lt: sunday, // End of the week (Sunday)
                        },
                    },
                },
                {
                    $group: {
                        _id: {
                            week: { $week: "$createdAt" },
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
