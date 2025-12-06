/**
 * DeleteUser Use Case - Application Layer
 * Handles the business logic for deleting a user
 */
class DeleteUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(id) {
        try {
            if (!id) {
                throw new Error('User ID is required');
            }

            // Check if user exists
            const user = await this.userRepository.findById(id);
            if (!user) {
                return {
                    success: false,
                    message: 'User not found'
                };
            }

            // Delete user
            await this.userRepository.delete(id);

            return {
                success: true,
                message: 'User deleted successfully'
            };
        } catch (error) {
            throw new Error(`Error deleting user: ${error.message}`);
        }
    }
}

module.exports = DeleteUser;

