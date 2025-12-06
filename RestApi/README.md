# User REST API

A complete REST API for user management with MongoDB and Express.js, built using **Clean Architecture** principles.

## Features

- ✅ **POST** - Create new users
- ✅ **GET** - Retrieve all users or specific user by ID
- ✅ **PUT** - Update existing users
- ✅ **DELETE** - Remove users
- ✅ Input validation and error handling
- ✅ MongoDB integration with Mongoose
- ✅ RESTful API design
- ✅ **Clean Architecture** - Separation of concerns with domain, application, infrastructure, and presentation layers

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Base URL
```
http://localhost:3000/api/users
```

### 1. Get All Users
```http
GET /api/users
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
      "first_name": "John",
      "last_name": "Doe",
      "email": "john.doe@example.com",
      "gender": "Male",
      "job_title": "Software Developer",
      "createdAt": "2023-07-20T10:30:00.000Z",
      "updatedAt": "2023-07-20T10:30:00.000Z"
    }
  ]
}
```

### 2. Get User by ID
```http
GET /api/users/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "gender": "Male",
    "job_title": "Software Developer",
    "createdAt": "2023-07-20T10:30:00.000Z",
    "updatedAt": "2023-07-20T10:30:00.000Z"
  }
}
```

### 3. Create New User
```http
POST /api/users
Content-Type: application/json

{
  "first_name": "Jane",
  "last_name": "Smith",
  "email": "jane.smith@example.com",
  "gender": "Female",
  "job_title": "Product Manager"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b4",
    "first_name": "Jane",
    "last_name": "Smith",
    "email": "jane.smith@example.com",
    "gender": "Female",
    "job_title": "Product Manager",
    "createdAt": "2023-07-20T10:30:00.000Z",
    "updatedAt": "2023-07-20T10:30:00.000Z"
  }
}
```

### 4. Update User
```http
PUT /api/users/:id
Content-Type: application/json

{
  "first_name": "Jane",
  "job_title": "Senior Product Manager"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b4",
    "first_name": "Jane",
    "last_name": "Smith",
    "email": "jane.smith@example.com",
    "gender": "Female",
    "job_title": "Senior Product Manager",
    "createdAt": "2023-07-20T10:30:00.000Z",
    "updatedAt": "2023-07-20T11:00:00.000Z"
  }
}
```

### 5. Delete User
```http
DELETE /api/users/:id
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

## User Schema

```javascript
{
  first_name: String (required),
  last_name: String (required),
  email: String (required, unique),
  gender: String (required, enum: ['Male', 'Female', 'Other']),
  job_title: String (required)
}
```

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "All fields are required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error fetching users",
  "error": "Error details"
}
```

## Testing

Run the test script to verify all endpoints:

```bash
node test-api.js
```

**Note**: Make sure the server is running before executing the test script.

## Example Usage with curl

### Create a user:
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "gender": "Male",
    "job_title": "Software Developer"
  }'
```

### Get all users:
```bash
curl http://localhost:3000/api/users
```

### Get user by ID:
```bash
curl http://localhost:3000/api/users/USER_ID_HERE
```

### Update user:
```bash
curl -X PUT http://localhost:3000/api/users/USER_ID_HERE \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Jane",
    "job_title": "Senior Developer"
  }'
```

### Delete user:
```bash
curl -X DELETE http://localhost:3000/api/users/USER_ID_HERE
```

## Project Structure (Clean Architecture)

```
src/
├── domain/                    # Domain Layer (Business Logic)
│   ├── entities/             # Business entities
│   │   └── User.js
│   └── repositories/         # Repository interfaces
│       └── IUserRepository.js
├── application/              # Application Layer (Use Cases)
│   └── useCases/
│       ├── GetAllUsers.js
│       ├── GetUserById.js
│       ├── CreateUser.js
│       ├── UpdateUser.js
│       └── DeleteUser.js
├── infrastructure/           # Infrastructure Layer (External Concerns)
│   ├── config/
│   │   └── database.js
│   └── database/
│       └── mongoose/
│           ├── UserModel.js
│           └── UserRepository.js
├── presentation/             # Presentation Layer (API/UI)
│   ├── controllers/
│   │   └── UserController.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── middleware/
│       ├── errorHandler.js
│       └── notFoundHandler.js
├── app.js                    # Application setup
└── server.js                 # Server entry point
```

### Architecture Layers

1. **Domain Layer**: Contains business entities and repository interfaces. No dependencies on external frameworks.
2. **Application Layer**: Contains use cases that implement business logic. Depends only on domain layer.
3. **Infrastructure Layer**: Implements repository interfaces and handles external concerns (database, APIs, etc.).
4. **Presentation Layer**: Handles HTTP requests/responses, routing, and middleware.

### Benefits of Clean Architecture

- ✅ **Separation of Concerns**: Each layer has a single responsibility
- ✅ **Testability**: Easy to unit test each layer independently
- ✅ **Maintainability**: Changes in one layer don't affect others
- ✅ **Flexibility**: Easy to swap implementations (e.g., change database)
- ✅ **Independence**: Business logic is independent of frameworks and databases

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **Body-parser** - Middleware for parsing request bodies
- **Clean Architecture** - Architectural pattern for maintainable code

