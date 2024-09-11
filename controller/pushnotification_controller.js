var admin = require('firebase-admin');

// Initialize the Firebase Admin SDK with service account credentials
var serviceAccount = require('../config/push-notification-key.json');
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

exports.sendPushNotification = (req, res) => {
    const { fcmToken, title, body, data } = req.body;

    if (!fcmToken) {
        return res.status(400).json({ success: false, message: 'FCM token is required' });
    }

    const message = {
        notification: {
            title: title || "Default Title",
            body: body || "Default Body"
        },
        data: data || {},
        token: fcmToken
    };

    admin.messaging().send(message)
        .then(response => {
            console.log("Successfully sent message:", response);
            return res.status(200).json({ success: true, message: 'Notification sent successfully' });
        })
        .catch(err => {
            console.error("Error sending message:", err);
            return res.status(500).json({ success: false, message: 'Error sending notification' });
        });
};
