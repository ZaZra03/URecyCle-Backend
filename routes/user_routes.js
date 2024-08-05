const router = require("express").Router();
const UserController = require('../controller/user_controller');
const LeaderboardController = require('../controller/leaderboard_controller');

router.post("/register",UserController.register);

router.post("/login", UserController.login);

router.get("/user", UserController.getUser);

router.get("/leaderboard", LeaderboardController.getEntries);


module.exports = router;