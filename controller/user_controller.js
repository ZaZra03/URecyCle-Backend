const UserServices = require('../services/user_service');

exports.register = async (req, res, next) => {
    try {
        const { email, password, firstName, lastName, studentNumber } = req.body;

        // Basic validation
        if (!email || !password || !firstName || !lastName || !studentNumber) {
            return res.status(400).json({ status: false, error: 'All fields are required' });
        }

        // Validate the length of studentNumber
        if (studentNumber.length !== 7) {
            return res.status(400).json({ status: false, error: 'Student number must be exactly 7 characters long' });
        }

        // Check if user already exists
        const existingUser = await UserServices.getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ status: false, error: `User with email ${email} is already registered` });
        }

        // Check if student number already exists
        const existingStudentNumber = await UserServices.getUserByStudentNumber(studentNumber);
        if (existingStudentNumber) {
            return res.status(400).json({ status: false, error: `Student number ${studentNumber} is already registered` });
        }

        // Register new user
        await UserServices.registerUser(email, password, firstName, lastName, studentNumber);
        res.status(201).json({ status: true, success: 'User registered successfully' });

    } catch (err) {
        console.error("Error registering user:", err); // Log the full error object
        next(err); // Pass error to global error handler
    }
};

exports.login = async (req, res, next) => {
    try {
        const { studentNumber, password } = req.body;

        if (!studentNumber || !password) {
            return res.status(400).json({ status: false, error: 'Student number and password are required' });
        }

        const user = await UserServices.getUserByStudentNumber(studentNumber);
        console.log('User fetched:', user); // Log fetched user details

        if (!user) {
            return res.status(404).json({ status: false, error: 'User does not exist' });
        }

        const isPasswordCorrect = await user.comparePassword(password);
        console.log('Password match:', isPasswordCorrect); // Log password comparison result

        if (!isPasswordCorrect) {
            return res.status(401).json({ status: false, error: 'Invalid student number or password' });
        }

        const tokenData = { _id: user._id, studentNumber: user.studentNumber };
        const token = await UserServices.generateAccessToken(tokenData, process.env.JWT_SECRET, '1h');

        res.status(200).json({ status: true, success: 'Login successful', token });
        // res.status(200).json({ status: true, success: 'Login successful'});

    } catch (error) {
        console.error("Error logging in user:", error); // Log the full error object
        next(error);
    }
};

exports.getUser = async (req, res, next) => {
    try {
        // Assuming you have some way to identify the user, e.g., from the token
        const userId = req.user._id;
        const user = await UserServices.getUserById(userId);

        if (!user) {
            return res.status(404).json({ status: false, error: 'User not found' });
        }

        res.status(200).json({ status: true, user });
    } catch (error) {
        console.error("Error fetching user:", error);
        next(error);
    }
};
