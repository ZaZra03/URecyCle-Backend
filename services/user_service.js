const UserModel = require("../models/user_model");
const LeaderboardModel = require("../models/leaderboard_model");
const UserNotificationModel = require("../models/userNotification_model");
const mongoose = require('mongoose');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

class UserServices {

    static async registerUser(email, password, firstName, lastName, studentNumber, college, role, fcmToken) {
        try {
            // Check if the user already exists by email
            const existingUser = await UserModel.findOne({ email });
            if (existingUser) {
                throw new Error("User already exists");
            }
    
            // Check if the student number already exists
            const existingStudentNumber = await UserModel.findOne({ studentNumber });
            if (existingStudentNumber) {
                throw new Error("Student number already exists");
            }
    
            // Create and save the new user
            const newUser = new UserModel({
                email,
                password, // consider hashing the password before saving
                firstName,
                lastName,
                studentNumber,
                college,
                role,
                fcmToken
            });
            await newUser.save();
            console.log('New user saved:', newUser);
    
            if (newUser.role === 'student') {
                // Create a leaderboard entry for the new user
                const newLeaderboardEntry = new LeaderboardModel({
                    _id: newUser._id,
                    name: firstName,
                    studentNumber,
                    college,
                    points: 0
                });
                await newLeaderboardEntry.save();
                console.log('New leaderboard entry saved:', newLeaderboardEntry);
    
                // Create a UserNotification entry for the new user
                const newUserNotification = new UserNotificationModel({
                    _id: newUser._id,
                    studentNumber,
                    notificationIds: [] // Initialize with an empty array
                });
                await newUserNotification.save();
                console.log('New user notification saved:', newUserNotification);
            }
    
            return newUser;
    
        } catch (err) {
            console.error("Error registering user:", err.message); // Log the error message without sensitive info
            throw err;
        }
    }

    // Get user details by email
    static async getUserByEmail(email) {
        try {
            return await UserModel.findOne({ email });
        } catch (err) {
            console.error("Error fetching user by email:", err.message); // Log the error message without sensitive info
            throw err;
        }
    }

    // Get user details by student number
    static async getUserByStudentNumber(studentNumber) {
        try {
            return await UserModel.findOne({ studentNumber });
        } catch (err) {
            console.error("Error fetching user by student number:", err.message); // Log the error message without sensitive info
            throw err;
        }
    }

    // Check if a user exists by email
    static async checkUser(email) {
        try {
            return await UserModel.findOne({ email });
        } catch (err) {
            console.error("Error checking user:", err.message); // Log the error message without sensitive info
            throw err;
        }
    }

    static async getUserById(userId) {
        try {
            // Validate the provided userId (simple check for validity)
            if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
                throw new Error('Invalid user ID');
            }

            // Find the user by ID
            const user = await UserModel.findById(userId).exec();
            
            // Return null if user not found
            if (!user) {
                return null;
            }

            // Return user object
            return user;
        } catch (err) {
            console.error("Error fetching user by ID:", err.message); // Log the error message
            throw err; // Rethrow error to be handled by the caller
        }
    }

    static async getAllStudents() {
        try {
            const students = await UserModel.find({ role: 'student' });
            return students;
        } catch (err) {
            console.error("Error fetching all students:", err.message);
            throw err;
        }
    }
    

    // Generate a JWT access token
    static generateAccessToken(tokenData, JWTSecret_Key, JWT_EXPIRE) {
        if (!JWTSecret_Key || !JWT_EXPIRE) {
            throw new Error("JWT secret key or expiration time is missing");
        }

        try {
            return jwt.sign(tokenData, JWTSecret_Key, { expiresIn: JWT_EXPIRE });
        } catch (err) {
            console.error("Error generating access token:", err.message); // Log the error message without sensitive info
            throw err;
        }
    }

    // static async toggleAcceptingWaste(studentNumber, acceptingWaste) {
    //     try {
    //         if (!studentNumber) {
    //             throw new Error('Invalid student number');
    //         }
    
    //         console.log(`Toggling acceptingWaste for studentNumber: ${studentNumber}, new status: ${acceptingWaste}`);
    
    //         const user = await UserModel.findOne({ studentNumber: studentNumber });
    //         if (!user) {
    //             console.log('User not found');
    //             throw new Error('User not found');
    //         }
    
    //         // Update acceptingWaste
    //         console.log(user.acceptingWaste);
    //         user.acceptingWaste = acceptingWaste;
    
    //         // Save the user and ensure it's properly saved
    //         const updatedUser = await user.save();
    //         console.log('User updated successfully:', updatedUser);
    
    //         return updatedUser;
    //     } catch (err) {
    //         console.error("Error toggling acceptingWaste status:", err.message);
    //         throw err;
    //     }
    // }
    
}

module.exports = UserServices;
