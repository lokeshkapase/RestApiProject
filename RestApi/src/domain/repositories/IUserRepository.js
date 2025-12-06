/**
 * User Repository Interface - Domain Layer
 * Defines the contract for user data access without implementation details
 */
class IUserRepository {
    /**
     * Get all users
     * @returns {Promise<Array<User>>}
     */
    async findAll() {
        throw new Error('Method findAll() must be implemented');
    }

    /**
     * Get user by ID
     * @param {string} id - User ID
     * @returns {Promise<User|null>}
     */
    async findById(id) {
        throw new Error('Method findById() must be implemented');
    }

    /**
     * Find user by email
     * @param {string} email - User email
     * @returns {Promise<User|null>}
     */
    async findByEmail(email) {
        throw new Error('Method findByEmail() must be implemented');
    }

    /**
     * Create a new user
     * @param {User} user - User entity
     * @returns {Promise<User>}
     */
    async create(user) {
        throw new Error('Method create() must be implemented');
    }

    /**
     * Update an existing user
     * @param {string} id - User ID
     * @param {Object} userData - User data to update
     * @returns {Promise<User|null>}
     */
    async update(id, userData) {
        throw new Error('Method update() must be implemented');
    }

    /**
     * Delete a user
     * @param {string} id - User ID
     * @returns {Promise<boolean>}
     */
    async delete(id) {
        throw new Error('Method delete() must be implemented');
    }
}

module.exports = IUserRepository;

