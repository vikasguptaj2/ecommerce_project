# Ecommerce Backend

## Setup
1. Create a `.env` file in `backend/` with:
```
MONGO_URI=your_mongo_uri
JWT_SECRET=your_jwt_secret
```

2. Install dependencies:
```
cd backend
npm install
```

3. Seed demo products:
```
npm run seed
```

4. Run server:
```
npm run dev
```

APIs:
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/auth/me (protected)
- CRUD /api/products
- /api/cart endpoints (protected)


Backend: Node.js, Express, MongoDB (Mongoose)  
- JWT authentication for signup/login  
- Product management (CRUD)  
- Cart API with database persistence
