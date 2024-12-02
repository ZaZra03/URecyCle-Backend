const BinStateService = require('../services/binstate_service');

// Toggle bin state for a specific bin
exports.toggleBinState = async (req, res) => {
    try {
        const { binType, acceptingWaste } = req.body;

        if (!binType || acceptingWaste === undefined) {
            return res.status(400).json({ status: false, error: 'Invalid request: binType and acceptingWaste are required' });
        }

        const updatedBinState = await BinStateService.toggleBinState(binType, acceptingWaste);

        if (!updatedBinState) {
            return res.status(500).json({ status: false, error: 'Failed to update bin state' });
        }

        res.status(200).json({ status: true, success: 'Bin state updated successfully', binState: updatedBinState });
    } catch (err) {
        console.error("Error toggling bin state:", err);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};

// Get all bin states
exports.getAllBinStates = async (req, res) => {
    try {
        const binStates = await BinStateService.getAllBinStates();

        res.status(200).json({ status: true, binStates });
    } catch (err) {
        console.error("Error fetching all bin states:", err);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};

// Get bin state for a specific bin
exports.getBinState = async (req, res) => {
    try {
        const { binType } = req.params;

        if (!binType) {
            return res.status(400).json({ status: false, error: 'binType is required' });
        }

        const binState = await BinStateService.getBinState(binType);

        res.status(200).json({ status: true, binState });
    } catch (err) {
        console.error("Error fetching bin state:", err);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};
