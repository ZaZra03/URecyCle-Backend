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
