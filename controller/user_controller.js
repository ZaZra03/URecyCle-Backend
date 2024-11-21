const UserServices = require('../services/user_service');

exports.register = async (req, res) => {
    try {
        const { email, password, firstName, lastName, studentNumber, college, role, fcmToken } = req.body;

        // Basic validation
        if (!email || !password || !firstName || !lastName || !studentNumber || !college) {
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

        // Register new user with FCM token
        const user = await UserServices.registerUser(email, password, firstName, lastName, studentNumber, college, role, fcmToken);

        const tokenData = { _id: user._id, studentNumber: user.studentNumber };
        const token = UserServices.generateAccessToken(tokenData, process.env.JWT_SECRET, '1h');

        const responseData = { status: true, success: 'User registered successfully', token, user: { role: user.role } };

        res.status(201).json(responseData);

    } catch (err) {
        console.error("Error registering user:", err); // Log the full error object
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { studentNumber, password, fcmToken } = req.body;

        if (!studentNumber || !password) {
            return res.status(400).json({ status: false, error: 'Student number and password are required' });
        }

        const user = await UserServices.getUserByStudentNumber(studentNumber);
        console.log('User fetched:', user);

        if (!user) {
            return res.status(404).json({ status: false, error: 'User does not exist' });
        }

        const isPasswordCorrect = await user.comparePassword(password);
        console.log('Password match:', isPasswordCorrect);

        if (!isPasswordCorrect) {
            return res.status(401).json({ status: false, error: 'Invalid student number or password' });
        }

        // Update the user's FCM token only if the user is not an admin
        if (user.role === 'student' && fcmToken) {
            user.fcmToken = fcmToken;
            await user.save();  // Save the updated user record
        }

        const tokenData = { _id: user._id, studentNumber: user.studentNumber };
        const token = UserServices.generateAccessToken(tokenData, process.env.JWT_SECRET, '1h');

        const responseData = { status: true, success: 'Login successful', token, user: { role: user.role, isFirstTimeLoggedIn: user.isFirstTimeLoggedIn } };

        res.status(200).json(responseData);
        console.log(responseData);

        if (user.isFirstTimeLoggedIn) {
            user.isFirstTimeLoggedIn = false;
            await user.save();
            console.log('User first-time login flag updated to false');
        }

    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};


exports.getUser = async (req, res) => {
    try {
        console.log('req.user:', req.user); // Check if req.user is set
        if (!req.user) {
            return res.status(401).json({ status: false, error: 'User not authenticated' });
        }

        const userId = req.user._id;
        const user = await UserServices.getUserById(userId);

        if (!user) {
            return res.status(404).json({ status: false, error: 'User not found' });
        }

        res.status(200).json({ status: true, user });
    } catch (error) {
        console.error("Error fetching user:", error);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const students = await UserServices.getAllStudents();
        if (!students || students.length === 0) {
            return res.status(404).json({ status: false, error: 'No students found' });
        }
        res.status(200).json({ status: true, users: students });
    } catch (error) {
        console.error("Error fetching all users:", error);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};

exports.toggleAcceptingWaste = async (req, res) => {
    try {
        const studentNumber = req.params.studentNumber; 
        const { acceptingWaste } = req.body;

        console.log(`Received studentNumber: ${studentNumber}`);
        console.log(`Received acceptingWaste: ${acceptingWaste}`);

        // Check if the user has admin role
        if (req.user.role !== 'admin') {
            return res.status(403).json({ status: false, error: 'Access denied' });
        }

        // Fetch the user by studentNumber
        const user = await UserServices.getUserByStudentNumber(studentNumber);
        if (!user) {
            return res.status(404).json({ status: false, error: 'User not found' });
        }

        // Update the acceptingWaste status
        const updatedUser = await UserServices.toggleAcceptingWaste(studentNumber, acceptingWaste);
        if (!updatedUser) {
            return res.status(500).json({ status: false, error: 'Failed to update waste acceptance status' });
        }

        res.status(200).json({ status: true, success: 'User waste acceptance status updated', user: updatedUser });
    } catch (err) {
        console.error("Error updating acceptingWaste status:", err);
        res.status(500).json({ status: false, error: 'Internal server error' });
    }
};


// exports.adminRegister = async (req, res, next) => {
//     try {
//         // Register new user
//         const { email, password, firstName, lastName, studentNumber, role } = req.body;
//         await UserServices.registerUser(email, password, firstName, lastName, studentNumber, role);
//         res.status(201).json({ status: true, success: 'User registered successfully' });

//     } catch (err) {
//         console.error("Error registering user:", err); // Log the full error object
//         next(err); // Pass error to global error handler
//     }
// };
