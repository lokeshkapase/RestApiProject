const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const userModel = require('./usermodel');


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.get('/', (req, res) => {
    return res.json({ 
        message: "Welcome to User REST API",
        endpoints: {
            "GET /api/users": "Get all users",
            "GET /api/users/:id": "Get user by ID",
            "POST /api/users": "Create new user",
            "PUT /api/users/:id": "Update user by ID",
            "DELETE /api/users/:id": "Delete user by ID"
        }
    });
});

// GET - Get all users
app.get('/api/users', async (req, res) => {
    try {
        const users = await userModel.find();
        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching users",
            error: error.message
        });
    }
});

// GET - Get user by ID
app.get('/api/users/:id', async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching user",
            error: error.message
        });
    }
});

// POST - Create new user
app.post('/api/users', async (req, res) => {
    try {
        const { first_name, last_name, email, gender, job_title } = req.body;
        
        // Validation
        if (!first_name || !last_name || !email || !gender || !job_title) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check if email already exists
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const newUser = await userModel.create({
            first_name,
            last_name,
            email,
            gender,
            job_title
        });

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newUser
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating user",
            error: error.message
        });
    }
});

// PUT - Update user by ID
app.put('/api/users/:id', async (req, res) => {
    try {
        const { first_name, last_name, email, gender, job_title } = req.body;
        
        // Check if user exists
        const existingUser = await userModel.findById(req.params.id);
        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check if email is being changed and if new email already exists
        if (email && email !== existingUser.email) {
            const emailExists = await userModel.findOne({ email });
            if (emailExists) {
                return res.status(400).json({
                    success: false,
                    message: "Email already exists"
                });
            }
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            req.params.id,
            {
                first_name: first_name || existingUser.first_name,
                last_name: last_name || existingUser.last_name,
                email: email || existingUser.email,
                gender: gender || existingUser.gender,
                job_title: job_title || existingUser.job_title
            },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: updatedUser
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error updating user",
            error: error.message
        });
    }
});

// DELETE - Delete user by ID
app.delete('/api/users/:id', async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        await userModel.findByIdAndDelete(req.params.id);
        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting user",
            error: error.message
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "Something went wrong!",
        error: err.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});