// services/notificationService.js

const admin = require('firebase-admin');
const NotificationModel = require('../models/pushnotifcation_model');
const UserNotificationModel = require('../models/userNotification_model');

// Initialize Firebase Admin SDK with service account credentials
const serviceAccount = require('../config/push-notification-key.json');
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

class NotificationService {
    /**
     * Send a push notification and save it to the database.
     * @param {Object} params - Parameters for the notification.
     * @param {String} params.fcmToken - The FCM token for the device.
     * @param {String} params.title - The title of the notification.
     * @param {String} params.body - The body text of the notification.
     * @param {Object} [params.data={}] - Additional data to include with the notification.
     * @returns {Promise<Object>} Result object indicating success or failure.
     */
    static async sendPushNotification({ fcmToken, title, body, data = {} }) {
        if (!fcmToken) {
            throw new Error('FCM token is required');
        }
    
        const message = {
            notification: {
                title: title || "Default Title",
                body: body || "Default Body"
            },
            data: data,
            token: fcmToken
        };
    
        try {
            // Send the notification via Firebase Cloud Messaging
            const response = await admin.messaging().send(message);
            console.log("Successfully sent message:", response);
    
            // Save notification to the database
            const notification = await NotificationModel.create({
                fcmToken,
                title,
                body,
                data,
                status: 'sent'
            });
    
            const notificationId = notification._id;
    
            // Update all users with the new notification ID
            await UserNotificationModel.updateMany(
                {},
                { $push: { notificationIds: notificationId } }
            );
    
            return { success: true, message: 'Notification sent and added to all users' };
        } catch (err) {
            console.error("Error sending message:", err);
    
            if (err.errorInfo.code === 'messaging/registration-token-not-registered') {
                console.log(`FCM token ${fcmToken} is invalid or unregistered, removing from the database.`);
                
                // Remove the invalid FCM token from the database
                await UserNotificationModel.updateMany(
                    { fcmToken: fcmToken },
                    { $pull: { fcmToken: fcmToken } }
                );
            }
    
            // Save failed notification to the database
            await NotificationModel.create({
                fcmToken,
                title,
                body,
                data,
                status: 'failed'
            });
    
            throw new Error('Error sending notification');
        }
    }
    

    /**
     * Get user notifications by student number.
     * @param {String} studentNumber - The student number to fetch notifications for.
     * @returns {Promise<Array>} Array of notifications for the user.
     */
    static async getUserNotifications(studentNumber) {
        try {
            // Find the user notifications by student number
            const userNotifications = await UserNotificationModel.findOne({ studentNumber })
                .populate('notificationIds')
                .exec();

            // If user has no notifications, return an empty array
            if (!userNotifications) {
                return [];
            }

            // Return the notifications
            return userNotifications.notificationIds;
        } catch (err) {
            console.error("Error fetching user notifications:", err.message);
            throw err;
        }
    }

    /**
     * Delete a specific notification for a user by student number.
     * @param {String} studentNumber - The student number of the user.
     * @param {String} notificationId - The ID of the notification to be deleted.
     * @returns {Promise<Object>} Result object indicating success or failure.
     */
    static async deleteUserNotification(studentNumber, notificationId) {
        try {
            // Find the user notification document by student number
            const userNotification = await UserNotificationModel.findOne({ studentNumber });

            // If no user found, return error
            if (!userNotification) {
                return { success: false, message: 'User not found' };
            }

            // Check if the notification exists in the user's notificationIds array
            const index = userNotification.notificationIds.indexOf(notificationId);
            if (index === -1) {
                return { success: false, message: 'Notification not found for this user' };
            }

            // Remove the notification ID from the array
            userNotification.notificationIds.splice(index, 1);

            // Save the updated user notification document
            await userNotification.save();

            return { success: true };
        } catch (err) {
            console.error("Error deleting notification:", err.message);
            throw err;
        }
    }

    /**
     * Retrieve all notifications from the database.
     * @returns {Promise<Array>} Array of notifications.
     */
    static async getAllNotifications() {
        try {
            return await NotificationModel.find().sort({ createdAt: -1 }).exec();
        } catch (err) {
            console.error("Error fetching notifications:", err.message);
            throw err;
        }
    }
}

module.exports = NotificationService;
