
## User Setup
### Generate Modules, Controllers and Services
## UsersService – User Database Operations

### Overview

The `UsersService` is responsible for managing user records in the database.

It uses TypeORM's `Repository<User>` to perform database operations.

The service currently provides two methods:

| Method | Responsibility |
|---|---|
| `findByUsername()` | Finds an existing user by username |
| `create()` | Creates and saves a new user |

### 1. Repository Injection

```ts
constructor(
  @InjectRepository(User)
  private readonly usersRepository: Repository<User>,
) {}
```

- `@InjectRepository(User)` injects the TypeORM repository for the User entity.
- `Repository<User>` provides methods for database operations.
- `usersRepository` is used to communicate with the users table.

### 2. Find User by Username

```ts
async findByUsername(username: string): Promise<User | null> {
  return this.usersRepository.findOneBy({ username });
}
```

**Purpose:** Find a user by their username.

- Accepts a username as a string.
- Searches the database for a matching user.
- Returns the user record if found.
- Returns `null` if no matching user exists.

**Used in:** `AuthService` during login and registration.

Example:

```ts
const user = await this.usersService.findByUsername('bob');

if (!user) {
  throw new UnauthorizedException(
    'Invalid username or password',
  );
}
```

### 3. Create User

```ts
async create(
  username: string,
  passwordHash: string,
): Promise<User> {
  const user = this.usersRepository.create({
    username,
    passwordHash,
  });

  return this.usersRepository.save(user);
}
```

**Purpose:** Create a new user and persist the record in the database.

The method performs two operations:

**Step 1 – Create entity instance**

```ts
const user = this.usersRepository.create({
  username,
  passwordHash,
});
```

Creates a new User entity instance. This does not save it to the database.

**Step 2 – Save to database**

```ts
return this.usersRepository.save(user);
```

Persists the user record and returns the saved entity, including generated fields such as the user ID.

### 4. Registration and Login Flow

**Registration**

1. `AuthController` receives `POST /auth/register`.
2. `AuthService` checks whether the username already exists.
3. `AuthService` hashes the password using Argon2id.
4. `UsersService.create()` creates and saves the user.
5. The API returns the registration response.

**Login**

1. `AuthController` receives `POST /auth/login`.
2. `AuthService` calls `UsersService.findByUsername()`.
3. `AuthService` verifies the password against the stored hash.
4. `JwtService` generates an access token.
5. The API returns the JWT.

### 5. Responsibilities and Architecture

| Component | Responsibility |
|---|---|
| `User` entity | Defines the database structure |
| `UsersService` | Finds and creates user records |
| `AuthService` | Handles registration, password verification and login |
| `AuthController` | Exposes authentication endpoints |
| `JwtStrategy` | Verifies JWTs and identifies authenticated users |

### 6. Important TypeORM Methods

| Method | Description |
|---|---|
| `findOneBy()` | Finds one database record matching given conditions |
| `create()` | Creates an entity instance without saving it |
| `save()` | Inserts or updates an entity in the database |

### Key Takeaway

The `UsersService` separates database operations from authentication logic.

- `UsersService` manages user records.
- `AuthService` manages authentication.
- `JwtStrategy` manages JWT verification.

This separation keeps the application modular, reusable and easier to maintain.

# Users Module

## Overview

The Users module manages user records in the RetroBid database.

It uses **NestJS**, **TypeORM** and the `User` entity to create and retrieve users.

The module is primarily used by the `AuthService` during registration and login.

## File Structure

```text
users/
├── users.module.ts
├── users.service.ts
└── user.entity.ts
```


## Authentication Integration

The Users module works together with the Auth module.

### Registration Flow

```text
POST /auth/register
       |
       v
  AuthController
       |
       v
   AuthService
       |
       ├── findByUsername()
       |
       ├── Argon2id password hashing
       |
       └── create()
              |
              v
         UsersService
              |
              v
           Database
```

### Login Flow

```text
POST /auth/login
       |
       v
  AuthController
       |
       v
   AuthService
       |
       v
  findByUsername()
       |
       v
  Verify password hash
       |
       v
  Generate JWT
       |
       v
  Return access_token
```

## Key Concepts

| Concept | Meaning |
|---|---|
| Entity | Defines the database table structure |
| Repository | Provides database access methods |
| `findOneBy()` | Searches for a matching record |
| `create()` | Creates an entity instance |
| `save()` | Persists an entity in the database |
| `Promise<User>` | Asynchronous operation returning a User |
| `Promise<User \| null>` | Returns a User or null |

## Design Principle

The Users module is responsible for **user data operations**, not authentication.

- `UsersService`: Database operations.
- `AuthService`: Registration, login and password verification.
- `JwtStrategy`: JWT verification and user identification.

This separation of responsibilities makes the application modular, reusable and easier to maintain.
