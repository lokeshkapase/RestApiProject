# Migration Notes

## Old Files

The following files from the original structure are no longer used but have been kept for reference:

- `app.js` (old) - Replaced by `src/app.js` and `src/server.js`
- `index.js` - Old entry point, no longer used
- `usermodel.js` - Replaced by `src/infrastructure/database/mongoose/UserModel.js` and `UserRepository.js`

## New Entry Point

The application now starts from:
- `src/server.js` - Main entry point that initializes the server

## Running the Application

```bash
npm start
```

This will run `src/server.js` which:
1. Connects to MongoDB
2. Initializes the Express app with Clean Architecture structure
3. Starts the server on port 3000 (or PORT from environment)

## API Endpoints

All API endpoints remain the same:
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Testing

The existing `test-api.js` file should work without modifications since the API endpoints haven't changed.

## Cleanup (Optional)

You can safely delete these old files after verifying the new structure works:
- `app.js` (old version)
- `index.js`
- `usermodel.js`

Make sure to test the application first before deleting!

