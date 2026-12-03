

## Authentification Setup
### Generate Modules, Controllers and Services

# Create folders
mkdir -p src/auth/{dto,strategies}
mkdir -p src/users
mkdir -p src/auctions/dto
mkdir -p src/bids/dto
mkdir -p data

# Authentication
nest generate module auth
nest generate controller auth
nest generate service auth

# Auth files
touch src/auth/auth.module.ts
touch src/auth/auth.controller.ts
touch src/auth/auth.service.ts
touch src/auth/strategies/jwt.strategy.ts
touch src/auth/dto/login.dto.ts
touch src/auth/dto/register.dto.ts