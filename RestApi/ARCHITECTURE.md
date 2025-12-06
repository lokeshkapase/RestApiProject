# Clean Architecture Documentation

## Overview

This project follows Clean Architecture principles, organizing code into distinct layers with clear dependencies and responsibilities.

## Architecture Layers

### 1. Domain Layer (`src/domain/`)

**Purpose**: Contains the core business logic and entities. This layer has no dependencies on external frameworks or libraries.

**Components**:
- **Entities** (`entities/User.js`): Core business objects with validation logic
- **Repository Interfaces** (`repositories/IUserRepository.js`): Contracts defining data access operations

**Key Principles**:
- Framework-independent
- Contains business rules and validation
- No external dependencies

### 2. Application Layer (`src/application/`)

**Purpose**: Contains use cases that orchestrate business logic. Each use case represents a single business operation.

**Components**:
- **Use Cases** (`useCases/`):
  - `GetAllUsers.js` - Retrieve all users
  - `GetUserById.js` - Retrieve a specific user
  - `CreateUser.js` - Create a new user
  - `UpdateUser.js` - Update an existing user
  - `DeleteUser.js` - Delete a user

**Key Principles**:
- Depends only on the Domain layer
- Each use case handles one business operation
- Contains application-specific business logic

### 3. Infrastructure Layer (`src/infrastructure/`)

**Purpose**: Implements technical details and external services. This layer implements the interfaces defined in the Domain layer.

**Components**:
- **Database** (`database/mongoose/`):
  - `UserModel.js` - Mongoose schema definition
  - `UserRepository.js` - Implementation of IUserRepository using Mongoose
- **Configuration** (`config/database.js`): Database connection management

**Key Principles**:
- Implements domain interfaces
- Handles external concerns (database, APIs, file system)
- Can be swapped without affecting other layers

### 4. Presentation Layer (`src/presentation/`)

**Purpose**: Handles user interface and external communication (HTTP requests/responses).

**Components**:
- **Controllers** (`controllers/UserController.js`): Handle HTTP requests and delegate to use cases
- **Routes** (`routes/userRoutes.js`): Define API endpoints
- **Middleware** (`middleware/`): Error handling and request processing

**Key Principles**:
- Depends on Application layer
- Handles HTTP-specific concerns
- Formats responses for external clients

## Dependency Flow

```
Presentation → Application → Domain
     ↓              ↓
Infrastructure → Domain
```

**Rule**: Dependencies point inward. Outer layers depend on inner layers, but inner layers never depend on outer layers.

## Data Flow Example: Creating a User

1. **HTTP Request** → `userRoutes.js` receives POST request
2. **Controller** → `UserController.create()` extracts request data
3. **Use Case** → `CreateUser.execute()` validates and processes business logic
4. **Entity** → `User` entity validates the data
5. **Repository** → `UserRepository.create()` saves to database
6. **Response** → Controller formats and returns HTTP response

## Benefits

1. **Testability**: Each layer can be tested independently with mocks
2. **Maintainability**: Changes in one layer don't cascade to others
3. **Flexibility**: Easy to swap implementations (e.g., change from MongoDB to PostgreSQL)
4. **Independence**: Business logic is independent of frameworks
5. **Scalability**: Easy to add new features without affecting existing code

## Adding New Features

To add a new feature (e.g., user authentication):

1. **Domain**: Add `User` entity methods or new entities
2. **Application**: Create new use cases (e.g., `AuthenticateUser.js`)
3. **Infrastructure**: Implement any needed repositories or external services
4. **Presentation**: Add controllers, routes, and middleware

## Testing Strategy

- **Domain**: Unit tests for entities and business rules
- **Application**: Unit tests for use cases (mock repositories)
- **Infrastructure**: Integration tests for database operations
- **Presentation**: Integration tests for API endpoints

