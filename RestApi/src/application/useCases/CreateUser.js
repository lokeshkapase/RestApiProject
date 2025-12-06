/**
 * CreateUser Use Case - Application Layer
 * Handles the business logic for creating a new user
 */
const User = require('../../domain/entities/User');

class CreateUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(userData) {
        try {
            // Create user entity
            const user = new User({
                id: null,
                first_name: userData.first_name,
                last_name: userData.last_name,
                email: userData.email,
                gender: userData.gender,
                job_title: userData.job_title
            });

            // Validate user
            const validation = user.validate();
            if (!validation.isValid) {
                return {
                    success: false,
                    message: validation.errors.join(', ')
                };
            }

            // Check if email already exists
            const existingUser = await this.userRepository.findByEmail(user.email);
            if (existingUser) {
                return {
                    success: false,
                    message: 'Email already exists'
                };
            }

            // Create user
            const createdUser = await this.userRepository.create(user);

            return {
                success: true,
                message: 'User created successfully',
                data: createdUser
            };
        } catch (error) {
            throw new Error(`Error creating user: ${error.message}`);
        }
    }
}

module.exports = CreateUser;

