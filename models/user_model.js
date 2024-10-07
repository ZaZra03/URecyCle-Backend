const db = require('../config/db');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    email: {
        type: String,
        lowercase: true,
        required: [true, "Email can't be empty"],
        match: [
            /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/,
            "Email format is not correct",
        ],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
    },
    firstName: {
        type: String,
        required: [true, "First name is required"],
    },
    lastName: {
        type: String,
        required: function() {
            return this.role === 'student'; // lastName is required only for students
        },
        message: "Last name is required for student users."
    },
    studentNumber: {
        type: String,
        required: [true, "Student number is required"],
        unique: true,
        validate: {
            validator: function(value) {
                if (this.role === 'admin') {
                    return true; 
                }
                return value && value.length === 7; // Ensure student number is 7 characters long for students
            },
            message: 'Student number must be exactly 7 characters.'
        }
    },
    college: {
        type: String,
        required: function() {
            return this.role === 'student'; // college is required only for students
        },
        message: "College is required for student users."
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student'
    },
    acceptingWaste: {
        type: Boolean,
        required: function() {
            return this.role === 'admin'; // acceptingWaste is required only for admins
        },
        message: "Accepting waste status is required for admin users."
    },
    fcmToken: {
        type: String,
        default: null,
    }
}, { timestamps: true });

// Pre-save hook to hash the password
userSchema.pre("save", async function (next) {
    const user = this;

    if (!user.isModified("password")) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(user.password, salt);

        console.log('Generated salt:', salt);
        console.log('Hashed password:', hash);

        user.password = hash;
        next();
    } catch (err) {
        console.error("Error hashing password:", err.message);
        next(err);
    }
});

// Method to compare entered password with hashed password
userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        console.log('Stored hashed password:', this.password); // Debug log
        console.log('Candidate password:', candidatePassword); // Debug log

        if (typeof this.password !== 'string') {
            throw new Error('Password is not set properly');
        }

        const isMatch = await bcrypt.compare(candidatePassword, this.password);

        console.log('Password match result:', isMatch);

        return isMatch;
    } catch (error) {
        console.error('Error comparing passwords:', error.message);
        throw error;
    }
};

userSchema.methods.toSafeObject = function () {
    const userObject = this.toObject({ virtuals: true }); 
    delete userObject.password;
    return userObject;
};

const UserModel = db.model('User', userSchema);
module.exports = UserModel;
