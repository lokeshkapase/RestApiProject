/**
 * Application Setup - Main App Configuration
 * Wires together all layers of the clean architecture
 */
const express = require('express');
const bodyParser = require('body-parser');

// Infrastructure
const UserRepository = require('./infrastructure/database/mongoose/UserRepository');

// Application (Use Cases)
const GetAllUsers = require('./application/useCases/GetAllUsers');
const GetUserById = require('./application/useCases/GetUserById');
const CreateUser = require('./application/useCases/CreateUser');
const UpdateUser = require('./application/useCases/UpdateUser');
const DeleteUser = require('./application/useCases/DeleteUser');

// Presentation
const UserController = require('./presentation/controllers/UserController');
const createUserRoutes = require('./presentation/routes/userRoutes');
const errorHandler = require('./presentation/middleware/errorHandler');
const notFoundHandler = require('./presentation/middleware/notFoundHandler');

function createApp() {
    const app = express();

    // Middleware
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    // Initialize repository
    const userRepository = new UserRepository();

    // Initialize use cases
    const getAllUsers = new GetAllUsers(userRepository);
    const getUserById = new GetUserById(userRepository);
    const createUser = new CreateUser(userRepository);
    const updateUser = new UpdateUser(userRepository);
    const deleteUser = new DeleteUser(userRepository);

    // Initialize controller
    const userController = new UserController(
        getAllUsers,
        getUserById,
        createUser,
        updateUser,
        deleteUser
    );

    // Routes
    app.get('/', (req, res) => {
        return res.json({
            message: 'Welcome to User REST API',
            architecture: 'Clean Architecture',
            endpoints: {
                'GET /api/users': 'Get all users',
                'GET /api/users/:id': 'Get user by ID',
                'POST /api/users': 'Create new user',
                'PUT /api/users/:id': 'Update user by ID',
                'DELETE /api/users/:id': 'Delete user by ID'
            }
        });
    });

    // User routes
    app.use('/api/users', createUserRoutes(userController));

    // Error handling middleware (must be last)
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}

module.exports = createApp;

