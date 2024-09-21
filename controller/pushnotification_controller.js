// controllers/pushnotification_controller.js
const NotificationService = require('../services/pushnotifcation_service');

exports.sendPushNotification = async (req, res) => {
    const { fcmToken, title, body, data } = req.body;

    try {
        const result = await NotificationService.sendPushNotification({ fcmToken, title, body, data });
        return res.status(200).json(result); // Send a 200 OK response with the result
    } catch (err) {
        console.error("Error sending push notification:", err.message);
        return res.status(500).json({ success: false, message: err.message }); // Send a 500 Internal Server Error response
    }
};

// Method to get notifications based on student number
exports.getUserNotifications = async (req, res) => {
    const { studentNumber } = req.params;  // Get student number from URL params

    try {
        const notifications = await NotificationService.getUserNotifications(studentNumber);
        return res.status(200).json(notifications);  // Send a 200 OK response with the notifications
    } catch (err) {
        console.error("Error fetching user notifications:", err.message);
        return res.status(500).json({ success: false, message: err.message });  // Send a 500 Internal Server Error response
    }
};

exports.deleteUserNotification = async (req, res) => {
    const { studentNumber, notificationId } = req.params;  // Get student number and notification ID from URL params

    try {
        const result = await NotificationService.deleteUserNotification(studentNumber, notificationId);
        
        if (result.success) {
            return res.status(200).json({ success: true, message: 'Notification deleted successfully' });
        } else {
            return res.status(404).json({ success: false, message: result.message });
        }
    } catch (err) {
        console.error("Error deleting user notification:", err.message);
        return res.status(500).json({ success: false, message: err.message });  // Send a 500 Internal Server Error response
    }
};


// Add this new method
exports.getAllNotifications = async (req, res) => {
    try {
        const notifications = await NotificationService.getAllNotifications();
        return res.status(200).json(notifications); // Send a 200 OK response with the notifications
    } catch (err) {
        console.error("Error fetching notifications:", err.message);
        return res.status(500).json({ success: false, message: err.message }); // Send a 500 Internal Server Error response
    }
};
