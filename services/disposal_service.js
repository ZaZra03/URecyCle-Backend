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
}

module.exports = DisposalService;
