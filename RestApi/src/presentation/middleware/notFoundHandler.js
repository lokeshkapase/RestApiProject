/**
 * Not Found Handler Middleware - Presentation Layer
 * Handles 404 errors for undefined routes
 */
const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
};

module.exports = notFoundHandler;

