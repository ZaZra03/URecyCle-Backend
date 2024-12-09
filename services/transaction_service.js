const TransactionModel = require('../models/transaction_model');
const DisposalModel = require('../models/disposal_model');

class TransactionService {
    /**
     * Add a new transaction and associated disposal (if applicable).
     * @param {string} studentNumber - The student's number.
     * @param {string} wasteType - The type of waste disposed.
     * @param {number} pointsEarned - Points earned from the transaction.
     * @returns {object} The saved transaction.
     */
    static async addTransaction(studentNumber, wasteType, pointsEarned) {
        try {
            // Create a new transaction
            const transaction = new TransactionModel({ studentNumber, wasteType, pointsEarned });
            await transaction.save();

            // If the waste type is not "Trash," create a corresponding disposal
            if (wasteType !== 'Trash') {
                const createdAt = new Date(); // Current date/time for the disposal
                const dayOfWeek = createdAt.getDay() + 1; // Compute dayOfWeek (1 = Sunday, 7 = Saturday)

                const newDisposal = new DisposalModel({
                    _id: transaction._id, // Use the transaction's ID for the disposal
                    wasteType,
                    dayOfWeek,
                    createdAt, // Set createdAt manually for consistency
                });
                await newDisposal.save();
            }

            return transaction;
        } catch (err) {
            console.error("Error creating transaction:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }

    /**
     * Get all transactions for a specific student.
     * @param {string} studentNumber - The student's number.
     * @returns {Array} List of transactions.
     */
    static async getTransactionsByStudentNumber(studentNumber) {
        try {
            const transactions = await TransactionModel.find({ studentNumber });
            return transactions;
        } catch (err) {
            console.error("Error fetching transactions:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }

    /**
     * Fetch all transactions based on a specific waste type.
     * @param {string} wasteType - The type of waste.
     * @returns {Array} List of transactions.
     */
    static async getTransactionsByWasteType(wasteType) {
        try {
            const transactions = await TransactionModel.find({ wasteType });
            return transactions;
        } catch (err) {
            console.error("Error fetching transactions by waste type:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }

    /**
     * Calculate the total points earned for a specific waste type.
     * @param {string} wasteType - The type of waste.
     * @returns {number} Total points.
     */
    static async getTotalPointsByWasteType(wasteType) {
        try {
            const totalPoints = await TransactionModel.aggregate([
                { $match: { wasteType } }, // Filter by wasteType
                { $group: { _id: null, totalPoints: { $sum: "$pointsEarned" } } } // Sum pointsEarned
            ]);
            return totalPoints.length > 0 ? totalPoints[0].totalPoints : 0; // Return total or 0 if no results
        } catch (err) {
            console.error("Error calculating total points by waste type:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }
}

module.exports = TransactionService;
