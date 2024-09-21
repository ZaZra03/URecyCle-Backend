const db = require('../config/db');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const userNotificationSchema = new Schema({
    studentNumber: {
        type: String,
        unique: true
    },
    notificationIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Notification'  // Reference to the Notification model
    }]

}, { timestamps: true });

const UserNotificationModel = db.model('UserNotification', userNotificationSchema);
module.exports = UserNotificationModel;
