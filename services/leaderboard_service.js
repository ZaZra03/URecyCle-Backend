const LeaderboardEntryModel = require('../models/leaderboard_model'); // Adjust the path as needed

class LeaderboardServices {
    // Fetch and sort leaderboard entries
    static async getEntries() {
        try {
            return await LeaderboardEntryModel.find().sort({ points: -1 }); // Sort by points in descending order
        } catch (err) {
            console.error("Error fetching leaderboard entries:", err.message); // Log the error message without sensitive info
            throw err;
        }
    }
}

module.exports = LeaderboardServices;
