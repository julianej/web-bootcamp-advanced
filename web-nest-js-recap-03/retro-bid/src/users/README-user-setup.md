
## User Setup
### Generate Modules, Controllers and Services

# Create folders
mkdir -p src/auth/{dto,strategies}
mkdir -p src/users
mkdir -p src/auctions/dto
mkdir -p src/bids/dto
mkdir -p data

# User files
touch src/users/users.module.ts
touch src/users/users.controller.ts
touch src/users/users.service.ts
touch src/users/user.entity.ts