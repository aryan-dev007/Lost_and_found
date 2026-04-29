# Lost and Found Tracker - Backend

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd server
   npm install
   ```
2. **Configure environment variables:**
   - Edit `.env` if needed (defaults provided for local MongoDB).
3. **Start the server:**
   ```bash
   npm run dev
   ```
   The server runs on `http://localhost:5000` by default.

## Folder Structure

- `/controllers` — Route logic
- `/models` — Mongoose schemas
- `/routes` — Express routes
- `/middleware` — Auth & error handling
- `/uploads` — Uploaded images
- `/utils` — Utility functions

## API Endpoints

- `POST /api/auth/register` — Register user
- `POST /api/auth/login` — Login user
- `GET /api/items` — List items (protected)
- `POST /api/items` — Create item (protected)
- `GET /api/items/:id` — Get item details (protected)
- `DELETE /api/items/:id` — Delete item (protected)
- `PATCH /api/items/:id/claim` — Mark as claimed (protected)
- `GET /api/match/:id` — Get matches for item (protected)
- `GET /api/users/users` — List users (admin only)
- `GET /api/users/items` — List all items (admin only)
- `DELETE /api/users/:id` — Delete user (admin only)

## Sample Dummy Data

You can use the API endpoints to create users and items. For quick testing, use tools like Postman or Insomnia.

---

Next: Frontend (React) setup will be generated after backend confirmation.
