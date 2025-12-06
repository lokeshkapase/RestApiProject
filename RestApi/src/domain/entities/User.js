/**
 * User Entity - Domain Layer
 * Represents the core business entity without any framework dependencies
 */
class User {
    constructor({ id, first_name, last_name, email, gender, job_title, createdAt, updatedAt }) {
        this.id = id;
        this.first_name = first_name;
        this.last_name = last_name;
        this.email = email;
        this.gender = gender;
        this.job_title = job_title;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    /**
     * Validate user data
     */
    validate() {
        const errors = [];

        if (!this.first_name || this.first_name.trim() === '') {
            errors.push('First name is required');
        }

        if (!this.last_name || this.last_name.trim() === '') {
            errors.push('Last name is required');
        }

        if (!this.email || this.email.trim() === '') {
            errors.push('Email is required');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
            errors.push('Email is invalid');
        }

        if (!this.gender || !['Male', 'Female', 'Other'].includes(this.gender)) {
            errors.push('Gender must be Male, Female, or Other');
        }

        if (!this.job_title || this.job_title.trim() === '') {
            errors.push('Job title is required');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Convert to plain object
     */
    toJSON() {
        return {
            id: this.id,
            first_name: this.first_name,
            last_name: this.last_name,
            email: this.email,
            gender: this.gender,
            job_title: this.job_title,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}

module.exports = User;

