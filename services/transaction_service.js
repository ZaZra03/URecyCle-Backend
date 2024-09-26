const TransactionModel = require('../models/transaction_model');
const DisposalModel = require('../models/disposal_model');

class TransactionService {
    static async addTransaction(studentNumber, wasteType, pointsEarned) {
        try {
            const transaction = new TransactionModel({ studentNumber, wasteType, pointsEarned });
            await transaction.save();

            if (wasteType !== 'Trash') {
                const newDisposal = new DisposalModel({ _id: transaction._id, wasteType });
                await newDisposal.save();
            }

            return transaction;
        } catch (err) {
            console.error("Error creating transaction:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }

    static async getTransactionsByStudentNumber(studentNumber) {
        try {
            const transactions = await TransactionModel.find({ studentNumber });
            return transactions;
        } catch (err) {
            console.error("Error fetching transactions:", err.message);
            throw err; // Rethrow error to be handled in the controller
        }
    }
}

module.exports = TransactionService;
