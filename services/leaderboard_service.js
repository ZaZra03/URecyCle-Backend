const LeaderboardEntryModel = require('../models/leaderboard_model'); // Adjust the path as needed

class LeaderboardServices {
    // Existing methods...

    /**
     * Fetch all leaderboard entries sorted by points in descending order.
     * @returns {Promise<Array>} Array of leaderboard entries.
     */
    static async getEntries() {
        try {
            return await LeaderboardEntryModel.find().sort({ points: -1 }).exec(); // Sort by points descending
        } catch (err) {
            console.error("Error fetching leaderboard entries:", err.message);
            throw err;
        }
    }

    /**
     * Fetch a specific leaderboard entry by student number.
     * @param {String} studentNumber - The student's unique identifier.
     * @returns {Promise<Object|null>} The leaderboard entry or null if not found.
     */
    static async getEntryByStudentNumber(studentNumber) {
        try {
            return await LeaderboardEntryModel.findOne({ studentNumber }).exec();
        } catch (err) {
            console.error("Error fetching leaderboard entry by studentNumber:", err.message);
            throw err;
        }
    }

    /**
     * Fetch the top N leaderboard entries sorted by points in descending order.
     * @param {Number} limit - The number of top entries to retrieve.
     * @returns {Promise<Array>} Array of top leaderboard entries.
     */
    static async getTopEntries(limit = 3) {
        try {
            return await LeaderboardEntryModel.find()
                .sort({ points: -1 })
                .limit(limit)
                .exec(); // Sort by points descending and limit to N
        } catch (err) {
            console.error(`Error fetching top ${limit} leaderboard entries:`, err.message);
            throw err;
        }
    }

    static async addPointsToUser(studentNumber, pointsToAdd) {
        try {
            const entry = await LeaderboardEntryModel.findOne({ studentNumber }).exec();
            if (!entry) {
                throw new Error('User not found');
            }

            // Add a fixed 10 points
            entry.points += pointsToAdd;

            // Save the updated entry back to the database
            await entry.save();
            return entry;
        } catch (err) {
            console.error("Error adding points to user:", err.message);
            throw err;
        }
    }
    
    static async deducePointsFromUser(studentNumber, pointsToDeduct) {
        try {
            const entry = await LeaderboardEntryModel.findOne({ studentNumber }).exec();
            if (!entry) {
                throw new Error('User not found');
            }
    
            // Ensure points don't go below zero
            entry.points = Math.max(0, entry.points - pointsToDeduct);
    
            // Save the updated entry back to the database
            await entry.save();
            return entry;
        } catch (err) {
            console.error("Error deducting points from user:", err.message);
            throw err;
        }
    }
}

module.exports = LeaderboardServices;
