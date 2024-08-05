const leaderboardService = require('../services/leaderboard_service');

exports.getEntries = async (req, res, next) => {
  try {
    const entries = await leaderboardService.getEntries();
    res.json(entries);
  } catch (error) {
    next(error);
  }
};
