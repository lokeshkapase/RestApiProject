/**
 * Database Configuration - Infrastructure Layer
 * Handles MongoDB connection setup
 */
const mongoose = require('mongoose');

class Database {
    constructor() {
        this.connection = null;
    }

    async connect(connectionString) {
        try {
            this.connection = await mongoose.connect(connectionString, {
                useNewUrlParser: true,
                useUnifiedTopology: true
            });
            console.log('✅ MongoDB connected successfully');
            return this.connection;
        } catch (error) {
            console.error('❌ MongoDB connection error:', error.message);
            throw error;
        }
    }

    async disconnect() {
        try {
            if (this.connection) {
                await mongoose.disconnect();
                console.log('✅ MongoDB disconnected');
            }
        } catch (error) {
            console.error('❌ MongoDB disconnection error:', error.message);
            throw error;
        }
    }

    isConnected() {
        return mongoose.connection.readyState === 1;
    }
}

module.exports = new Database();

