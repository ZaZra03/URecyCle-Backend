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

// New getEntryByStudentNumber method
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
