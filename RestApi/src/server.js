/**
 * Server Entry Point
 * Initializes the server and database connection
 */
const createApp = require('./app');
const database = require('./infrastructure/config/database');

// MongoDB connection string (should be in environment variables in production)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://lokeshkapase87_db_user:v8lKAU77RlDq69Zn@cluster0.wazm5gi.mongodb.net/';

async function startServer() {
    try {
        // Connect to database
        await database.connect(MONGODB_URI);

        // Create Express app
        const app = createApp();

        // Start server
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`🚀 Server is running on port ${PORT}`);
            console.log(`📍 API available at http://localhost:${PORT}/api/users`);
        });

        // Graceful shutdown
        process.on('SIGTERM', async () => {
            console.log('SIGTERM signal received: closing HTTP server');
            await database.disconnect();
            process.exit(0);
        });

        process.on('SIGINT', async () => {
            console.log('SIGINT signal received: closing HTTP server');
            await database.disconnect();
            process.exit(0);
        });

    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

// Start the server
startServer();

