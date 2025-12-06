/**
 * GetUserById Use Case - Application Layer
 * Handles the business logic for retrieving a user by ID
 */
class GetUserById {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(id) {
        try {
            if (!id) {
                throw new Error('User ID is required');
            }

            const user = await this.userRepository.findById(id);
            
            if (!user) {
                return {
                    success: false,
                    message: 'User not found'
                };
            }

            return {
                success: true,
                data: user
            };
        } catch (error) {
            throw new Error(`Error fetching user: ${error.message}`);
        }
    }
}

module.exports = GetUserById;

