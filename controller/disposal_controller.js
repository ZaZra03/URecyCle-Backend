const DisposalService = require('../services/disposal_service');

exports.fetchTotalDisposals = async (req, res) => {
    try {
        const totalDisposals = await DisposalService.getTotalDisposals();
        res.status(200).json({ total: totalDisposals });
    } catch (error) {
        console.error("Error fetching total disposals:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.fetchAllDisposals = async (req, res) => {
    try {
        const disposals = await DisposalService.getAllDisposals();
        res.status(200).json(disposals);
    } catch (error) {
        console.error("Error fetching all disposals:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.fetchWeeklyDisposals = async (req, res) => {
    const { startDate, endDate } = req.query; // Fetch from query params

    try {
        const weeklyDisposals = await DisposalService.getWeeklyDisposals(startDate, endDate);
        res.status(200).json(weeklyDisposals);
    } catch (error) {
        console.error("Error fetching weekly disposals:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};
