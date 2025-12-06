/**
 * User Controller - Presentation Layer
 * Handles HTTP requests and delegates to use cases
 */
class UserController {
    constructor(getAllUsers, getUserById, createUser, updateUser, deleteUser) {
        this.getAllUsers = getAllUsers;
        this.getUserById = getUserById;
        this.createUser = createUser;
        this.updateUser = updateUser;
        this.deleteUser = deleteUser;
    }

    /**
     * Get all users
     */
    async getAll(req, res, next) {
        try {
            const result = await this.getAllUsers.execute();
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get user by ID
     */
    async getById(req, res, next) {
        try {
            const { id } = req.params;
            const result = await this.getUserById.execute(id);
            
            if (!result.success) {
                return res.status(404).json(result);
            }
            
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Create new user
     */
    async create(req, res, next) {
        try {
            const userData = req.body;
            const result = await this.createUser.execute(userData);
            
            if (!result.success) {
                return res.status(400).json(result);
            }
            
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Update user
     */
    async update(req, res, next) {
        try {
            const { id } = req.params;
            const userData = req.body;
            const result = await this.updateUser.execute(id, userData);
            
            if (!result.success) {
                const statusCode = result.message === 'User not found' ? 404 : 400;
                return res.status(statusCode).json(result);
            }
            
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Delete user
     */
    async delete(req, res, next) {
        try {
            const { id } = req.params;
            const result = await this.deleteUser.execute(id);
            
            if (!result.success) {
                return res.status(404).json(result);
            }
            
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = UserController;

