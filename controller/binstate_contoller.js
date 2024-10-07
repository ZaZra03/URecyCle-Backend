const BinStateService = require('../services/binstate_service');

exports.toggleAcceptingWaste = async (req, res) => {
    try {
        const { acceptingWaste } = req.body;

        console.log(`Received acceptingWaste: ${acceptingWaste}`);

        // Check if the user has admin role
        // if (req.user.role !== 'admin') {
        //     return res.status(403).json({ status: false, error: 'Access denied' });
        // }

        // Update the acceptingWaste status using BinStateService
        const updatedBinState = await BinStateService.toggleAcceptingWaste(acceptingWaste);
        
        if (!updatedBinState) {
            return res.status(500).json({ status: false, error: 'Failed to update waste acceptance status' });
        }

        res.status(200).json({ status: true, success: 'Bin state updated successfully', binState: updatedBinState });
    } catch (err) {
        console.error("Error updating acceptingWaste status:", err);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};

exports.getAcceptingWasteStatus = async (req, res) => {
    try {
        const binState = await BinStateService.getAcceptingWasteStatus();

        if (!binState) {
            return res.status(404).json({ status: false, error: 'Bin state not found' });
        }

        res.status(200).json({
            status: true,
            acceptingWaste: binState.acceptingWaste,
        });
    } catch (err) {
        console.error("Error fetching acceptingWaste status:", err);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};
