const UserModel = require("../models/user_model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

class UserServices {
    static async registerUser(email, password) {
        try {
            // Check if user already exists
            const existingUser = await UserModel.findOne({ email });
            if (existingUser) {
                throw new Error("User already exists");
            }

            // Hash the password before saving
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            // Create and save new user
            const createUser = new UserModel({ email, password: hashedPassword });
            return await createUser.save();
        } catch (err) {
            console.error("Error registering user:", err.message); // Log error message without sensitive info
            throw err;
        }
    }

    static async getUserByEmail(email) {
        try {
            return await UserModel.findOne({ email });
        } catch (err) {
            console.error("Error fetching user by email:", err.message); // Log error message without sensitive info
            throw err;
        }
    }

    static async checkUser(email) {
        try {
            return await UserModel.findOne({ email });
        } catch (err) {
            console.error("Error checking user:", err.message); // Log error message without sensitive info
            throw err;
        }
    }

    static async generateAccessToken(tokenData, JWTSecret_Key, JWT_EXPIRE) {
        if (!JWTSecret_Key || !JWT_EXPIRE) {
            throw new Error("JWT secret key or expiration time is missing");
        }

        try {
            return jwt.sign(tokenData, JWTSecret_Key, { expiresIn: JWT_EXPIRE });
        } catch (err) {
            console.error("Error generating access token:", err.message); // Log error message without sensitive info
            throw err;
        }
    }
}

module.exports = UserServices;
