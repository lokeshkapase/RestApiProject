/**
 * GetAllUsers Use Case - Application Layer
 * Handles the business logic for retrieving all users
 */
class GetAllUsers {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute() {
        try {
            const users = await this.userRepository.findAll();
            return {
                success: true,
                count: users.length,
                data: users
            };
        } catch (error) {
            throw new Error(`Error fetching users: ${error.message}`);
        }
    }
}

module.exports = GetAllUsers;

