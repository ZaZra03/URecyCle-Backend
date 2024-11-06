const leaderboardService = require('../services/leaderboard_service');

exports.getEntries = async (req, res) => {
    try {
        const entries = await leaderboardService.getEntries();
        res.status(200).json(entries); // Send a 200 OK response with the entries
    } catch (error) {
        console.error("Error fetching leaderboard entries:", error.message);
        res.status(500).json({ message: "Internal Server Error" }); // Send a 500 Internal Server Error response
    }
};

// Existing getEntryByStudentNumber method
exports.getEntryByStudentNumber = async (req, res) => {
    const { studentNumber } = req.params;
    try {
        const entry = await leaderboardService.getEntryByStudentNumber(studentNumber);
        if (entry) {
            res.status(200).json(entry); // Send a 200 OK response with the entry
        } else {
            res.status(404).json({ message: "Entry not found" }); // Send a 404 Not Found response if no entry is found
        }
    } catch (error) {
        console.error("Error fetching leaderboard entry by studentNumber:", error.message);
        res.status(500).json({ message: "Internal Server Error" }); // Send a 500 Internal Server Error response
    }
};

/**
 * Get top N leaderboard entries, defaulting to top 3.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
exports.getTopEntries = async (req, res) => {
    try {
        const topEntries = await leaderboardService.getTopEntries(3); // Fetch top 3 entries
        res.status(200).json(topEntries); // Send a 200 OK response with the top entries
    } catch (error) {
        console.error("Error fetching top leaderboard entries:", error.message);
        res.status(500).json({ message: "Internal Server Error" }); // Send a 500 Internal Server Error response
    }
};

exports.addPointsToUser = async (req, res) => {
  const { studentNumber } = req.params;
  const { pointsToAdd } = req.body; // Get points to add from the request body

  if (typeof pointsToAdd !== 'number' || pointsToAdd <= 0) {
    return res.status(400).json({ message: "Invalid points value. It must be a positive number." });
  }

  try {
    const updatedEntry = await leaderboardService.addPointsToUser(studentNumber, pointsToAdd);
    res.status(200).json(updatedEntry); // Send the updated entry back to the client
  } catch (error) {
    console.error("Error adding points to user:", error.message);
    if (error.message === 'User not found') {
      res.status(404).json({ message: "User not found" });
    } else {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
};

exports.deductPointsFromUser = async (req, res) => {
    const { studentNumber } = req.params;
    const { pointsToDeduct } = req.body; // Assuming points to deduct are sent in the request body

    try {
        const updatedEntry = await leaderboardService.deducePointsFromUser(studentNumber, pointsToDeduct);
        res.status(200).json(updatedEntry); // Send the updated entry back to the client
    } catch (error) {
        console.error("Error deducting points from user:", error.message);
        if (error.message === 'User not found') {
            res.status(404).json({ message: "User not found" });
        } else {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
};


