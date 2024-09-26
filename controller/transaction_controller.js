const TransactionService = require('../services/transaction_service');

exports.createTransaction = async (req, res) => {
    const { studentNumber, wasteType, pointsEarned } = req.body;

    try {
        const newTransaction = await TransactionService.addTransaction(studentNumber, wasteType, pointsEarned);
        res.status(201).json(newTransaction);
    } catch (error) {
        console.error("Error creating transaction:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.fetchTransactionsByStudentNumber = async (req, res) => {
    const { studentNumber } = req.params;

    try {
        const transactions = await TransactionService.getTransactionsByStudentNumber(studentNumber);
        res.status(200).json(transactions);
    } catch (error) {
        console.error("Error fetching transactions:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};
