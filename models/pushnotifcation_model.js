const db = require('../config/db');
const mongoose = require('mongoose');
const { Schema } = mongoose;

// Define the schema for notifications
const notificationSchema = new Schema({
    fcmToken: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    },
    data: {
        type: Map,
        of: String,
        default: {}
    },
    status: {
        type: String,
        enum: ['sent', 'failed'],
        default: 'sent'
    }
}, { timestamps: true }); // Automatically include `createdAt` and `updatedAt`

// Create and export the Notification model
const NotificationModel = db.model('Notification', notificationSchema);

module.exports = NotificationModel;
