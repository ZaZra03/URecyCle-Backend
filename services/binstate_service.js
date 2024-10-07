const BinStateModel = require("../models/binstate_model");

class BinStateService {
    static async toggleAcceptingWaste(acceptingWaste) {
        try {
            let binState = await BinStateModel.findOne();

            if (!binState) {
                binState = new BinStateModel({ acceptingWaste });
            } else {
                binState.acceptingWaste = acceptingWaste;
            }

            const updatedBinState = await binState.save();
            return updatedBinState;
        } catch (err) {
            console.error("Error toggling acceptingWaste status:", err.message);
            throw err;
        }
    }

    static async getAcceptingWasteStatus() {
        try {
            const binState = await BinStateModel.findOne();
            if (!binState) {
                throw new Error('Bin state not found');
            }
            return binState;
        } catch (err) {
            console.error("Error fetching acceptingWaste status:", err.message);
            throw err;
        }
    }
}

module.exports = BinStateService;
