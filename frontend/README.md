# Ecommerce Frontend

## Setup
1. Create `.env` in `frontend/`:
```
VITE_API_URL=http://localhost:5000/api
```

2. Install and run:
```
cd frontend
npm install
npm run dev
```

The app supports:
- Signup / Login
- Product listing with filters
- Add to cart (local for guests, server-side for logged in users)
- Cart persists after login by syncing local cart to server on login


Frontend: React + Vite  
- Product listing with filters  
- Signup/Login forms  
- Cart page with localStorage persistence that syncs with backend on login
