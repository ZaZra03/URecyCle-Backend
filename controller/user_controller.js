const UserServices = require('../services/user_service');

exports.register = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Basic validation
        if (!email || !password) {
            return res.status(400).json({ status: false, error: 'Email and password are required' });
        }

        // Check if user already exists
        const existingUser = await UserServices.getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ status: false, error: `User with email ${email} is already registered` });
        }

        // Register new user
        await UserServices.registerUser(email, password);
        res.status(201).json({ status: true, success: 'User registered successfully' });

    } catch (err) {
        console.error("Error registering user:", err.message); // Log error message
        next(err); // Pass error to global error handler
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Basic validation
        if (!email || !password) {
            return res.status(400).json({ status: false, error: 'Email and password are required' });
        }

        // Check if user exists
        const user = await UserServices.checkUser(email);
        if (!user) {
            return res.status(404).json({ status: false, error: 'User does not exist' });
        }

        // Verify password
        const isPasswordCorrect = await user.comparePassword(password);
        if (!isPasswordCorrect) {
            return res.status(401).json({ status: false, error: 'Invalid email or password' });
        }

        // Generate JWT token
        const tokenData = { _id: user._id, email: user.email };
        const token = await UserServices.generateAccessToken(tokenData, process.env.JWT_SECRET, '1h');

        res.status(200).json({ status: true, success: 'Login successful', token });

    } catch (error) {
        console.error("Error logging in user:", error.message); // Log error message
        next(error); // Pass error to global error handler
    }
};
