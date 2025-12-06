/**
 * User Routes - Presentation Layer
 * Defines all user-related API endpoints
 */
const express = require('express');
const router = express.Router();

function createUserRoutes(userController) {
    // Get all users
    router.get('/', (req, res, next) => userController.getAll(req, res, next));

    // Get user by ID
    router.get('/:id', (req, res, next) => userController.getById(req, res, next));

    // Create new user
    router.post('/', (req, res, next) => userController.create(req, res, next));

    // Update user
    router.put('/:id', (req, res, next) => userController.update(req, res, next));

    // Delete user
    router.delete('/:id', (req, res, next) => userController.delete(req, res, next));

    return router;
}

module.exports = createUserRoutes;

