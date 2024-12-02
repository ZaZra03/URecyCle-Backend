const BinStateModel = require("../models/binstate_model");

class BinStateService {
    // Toggle acceptingWaste for a specific bin
    static async toggleBinState(binType, acceptingWaste) {
        try {
            let binState = await BinStateModel.findOne({ binType });

            if (!binState) {
                binState = new BinStateModel({ binType, acceptingWaste });
            } else {
                binState.acceptingWaste = acceptingWaste;
            }

            const updatedBinState = await binState.save();
            return updatedBinState;
        } catch (err) {
            console.error(`Error toggling bin state for ${binType}:`, err.message);
            throw err;
        }
    }

    // Get the acceptingWaste status for all bins
    static async getAllBinStates() {
        try {
            const binStates = await BinStateModel.find();
            return binStates;
        } catch (err) {
            console.error("Error fetching all bin states:", err.message);
            throw err;
        }
    }

    // Get the acceptingWaste status for a specific bin
    static async getBinState(binType) {
        try {
            const binState = await BinStateModel.findOne({ binType });
            if (!binState) {
                throw new Error(`Bin state for ${binType} not found`);
            }
            return binState;
        } catch (err) {
            console.error(`Error fetching bin state for ${binType}:`, err.message);
            throw err;
        }
    }
}

module.exports = BinStateService;
