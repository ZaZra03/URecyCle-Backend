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

router.patch('/binstate', authMiddleware, BinStateController.toggleBinState);

router.get('/binstate', authMiddleware, BinStateController.getAllBinStates);

router.get('/binstate/:binType', authMiddleware, BinStateController.getBinState);

router.get("/all-users", authMiddleware, UserController.getAllUsers);

router.get("/leaderboard", authMiddleware, LeaderboardController.getEntries);

router.get("/leaderboard/:studentNumber", authMiddleware, LeaderboardController.getEntryByStudentNumber);

router.get("/top-entries", authMiddleware, LeaderboardController.getTopEntries);

router.post('/leaderboard/:studentNumber/add-points', authMiddleware, LeaderboardController.addPointsToUser);

router.post('/leaderboard/:studentNumber/deduct-points', authMiddleware, LeaderboardController.deductPointsFromUser);

router.post('/send-notification', authMiddleware, PushNotificationController.sendPushNotification);

router.get('/notifications/:studentNumber', authMiddleware, PushNotificationController.getUserNotifications);

router.delete('/notifications/:studentNumber/:notificationId', authMiddleware, PushNotificationController.deleteUserNotification);

router.get('/notifications', authMiddleware, PushNotificationController.getAllNotifications);

router.post('/transactions', authMiddleware, TransactionController.createTransaction);

router.get('/transactions/:studentNumber', authMiddleware, TransactionController.fetchTransactionsByStudentNumber);

router.get('/transactions/waste/:wasteType', authMiddleware, TransactionController.fetchTransactionsByWasteType);

router.get('/transactions/points/:wasteType',authMiddleware, TransactionController.fetchTotalPointsByWasteType);

router.get('/total-disposal', authMiddleware, DisposalController.fetchTotalDisposals);

router.get('/all-disposal', authMiddleware, DisposalController.fetchAllDisposals);

router.get('/weekly-disposal', authMiddleware, DisposalController.fetchWeeklyDisposals);

module.exports = router;
