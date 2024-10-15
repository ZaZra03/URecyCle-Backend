const router = require('express').Router();
const UserController = require('../controller/user_controller');
const LeaderboardController = require('../controller/leaderboard_controller');
const PushNotificationController = require('../controller/pushnotification_controller');
const TransactionController = require('../controller/transaction_controller');
const DisposalController = require('../controller/disposal_controller');
const BinStateController = require('../controller/binstate_contoller');
const authMiddleware = require('../middleware/authMiddleware');

router.post("/register",UserController.register);

// router.post("/admin",UserController.adminRegister);

router.post("/login", UserController.login);

router.get("/user", authMiddleware, UserController.getUser);

router.patch('/user/:studentNumber/acceptingWaste', authMiddleware, UserController.toggleAcceptingWaste);

router.patch('/binstate', BinStateController.toggleAcceptingWaste);

router.get('/binstate', BinStateController.getAcceptingWasteStatus);

router.get("/all-users", UserController.getAllUsers);

router.get("/leaderboard", LeaderboardController.getEntries);

router.get("/leaderboard/:studentNumber", LeaderboardController.getEntryByStudentNumber);

router.get("/top-entries", LeaderboardController.getTopEntries);

router.post('/leaderboard/:studentNumber/add-points', LeaderboardController.addPointsToUser);

router.post('/leaderboard/:studentNumber/deduct-points', LeaderboardController.deductPointsFromUser);

router.post('/send-notification', PushNotificationController.sendPushNotification);

router.get('/notifications/:studentNumber', PushNotificationController.getUserNotifications);

router.delete('/notifications/:studentNumber/:notificationId', PushNotificationController.deleteUserNotification);

router.get('/notifications', PushNotificationController.getAllNotifications);

router.post('/transactions', TransactionController.createTransaction);

router.get('/transactions/:studentNumber', TransactionController.fetchTransactionsByStudentNumber);

router.get('/total-disposal', DisposalController.fetchTotalDisposals);

router.get('/all-disposal', DisposalController.fetchAllDisposals);

module.exports = router;