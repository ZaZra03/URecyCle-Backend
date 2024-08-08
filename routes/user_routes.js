const router = require("express").Router();
const UserController = require('../controller/user_controller');
const LeaderboardController = require('../controller/leaderboard_controller');
const authMiddleware = require('../middleware/authMiddleware');

router.post("/register",UserController.register);

// router.post("/admin",UserController.adminRegister);

router.post("/login", UserController.login);

router.get("/logout", UserController.logout);

router.get("/user", authMiddleware, UserController.getUser);

router.get("/leaderboard", LeaderboardController.getEntries);


module.exports = router;