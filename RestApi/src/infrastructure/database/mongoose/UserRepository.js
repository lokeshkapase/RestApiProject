/**
 * User Repository Implementation - Infrastructure Layer
 * Implements the IUserRepository interface using Mongoose
 */
const UserModel = require('./UserModel');
const User = require('../../../domain/entities/User');

class UserRepository {
    /**
     * Convert Mongoose document to User entity
     */
    _toEntity(mongooseDoc) {
        if (!mongooseDoc) return null;
        
        return new User({
            id: mongooseDoc._id.toString(),
            first_name: mongooseDoc.first_name,
            last_name: mongooseDoc.last_name,
            email: mongooseDoc.email,
            gender: mongooseDoc.gender,
            job_title: mongooseDoc.job_title,
            createdAt: mongooseDoc.createdAt,
            updatedAt: mongooseDoc.updatedAt
        });
    }

    /**
     * Get all users
     */
    async findAll() {
        try {
            const users = await UserModel.find().sort({ createdAt: -1 });
            return users.map(user => this._toEntity(user));
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    }

    /**
     * Get user by ID
     */
    async findById(id) {
        try {
            const user = await UserModel.findById(id);
            return this._toEntity(user);
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    }

    /**
     * Find user by email
     */
    async findByEmail(email) {
        try {
            const user = await UserModel.findOne({ email: email.toLowerCase() });
            return this._toEntity(user);
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    }

    /**
     * Create a new user
     */
    async create(userEntity) {
        try {
            const userDoc = new UserModel({
                first_name: userEntity.first_name,
                last_name: userEntity.last_name,
                email: userEntity.email.toLowerCase(),
                gender: userEntity.gender,
                job_title: userEntity.job_title
            });

            const savedUser = await userDoc.save();
            return this._toEntity(savedUser);
        } catch (error) {
            if (error.code === 11000) {
                throw new Error('Email already exists');
            }
            throw new Error(`Database error: ${error.message}`);
        }
    }

    /**
     * Update an existing user
     */
    async update(id, userData) {
        try {
            const updatedUser = await UserModel.findByIdAndUpdate(
                id,
                {
                    first_name: userData.first_name,
                    last_name: userData.last_name,
                    email: userData.email.toLowerCase(),
                    gender: userData.gender,
                    job_title: userData.job_title
                },
                { new: true, runValidators: true }
            );

            return this._toEntity(updatedUser);
        } catch (error) {
            if (error.code === 11000) {
                throw new Error('Email already exists');
            }
            throw new Error(`Database error: ${error.message}`);
        }
    }

    /**
     * Delete a user
     */
    async delete(id) {
        try {
            const result = await UserModel.findByIdAndDelete(id);
            return !!result;
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    }
}

module.exports = UserRepository;

