const LeaderboardEntryModel = require('../models/leaderboard_model'); // Adjust the path as needed

class LeaderboardServices {
    // Fetch and sort leaderboard entries
    static async getEntries() {
        try {
            return await LeaderboardEntryModel.find().sort({ points: -1 }).exec(); // Sort by points in descending order
        } catch (err) {
            console.error("Error fetching leaderboard entries:", err.message);
            throw err;
        }
    }

    // Fetch a specific entry by studentNumber
    static async getEntryByStudentNumber(studentNumber) {
        try {
            return await LeaderboardEntryModel.findOne({ studentNumber }).exec();
        } catch (err) {
            console.error("Error fetching leaderboard entry by studentNumber:", err.message);
            throw err;
        }
    }
}

module.exports = LeaderboardServices;
