/**
 * UpdateUser Use Case - Application Layer
 * Handles the business logic for updating an existing user
 */
class UpdateUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async execute(id, userData) {
        try {
            if (!id) {
                throw new Error('User ID is required');
            }

            // Check if user exists
            const existingUser = await this.userRepository.findById(id);
            if (!existingUser) {
                return {
                    success: false,
                    message: 'User not found'
                };
            }

            // Check if email is being changed and if new email already exists
            if (userData.email && userData.email !== existingUser.email) {
                const emailExists = await this.userRepository.findByEmail(userData.email);
                if (emailExists) {
                    return {
                        success: false,
                        message: 'Email already exists'
                    };
                }
            }

            // Merge existing data with new data
            const updatedData = {
                first_name: userData.first_name || existingUser.first_name,
                last_name: userData.last_name || existingUser.last_name,
                email: userData.email || existingUser.email,
                gender: userData.gender || existingUser.gender,
                job_title: userData.job_title || existingUser.job_title
            };

            // Update user
            const updatedUser = await this.userRepository.update(id, updatedData);

            return {
                success: true,
                message: 'User updated successfully',
                data: updatedUser
            };
        } catch (error) {
            throw new Error(`Error updating user: ${error.message}`);
        }
    }
}

module.exports = UpdateUser;

