# Lost and Found Tracker - Frontend

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd client
   npm install
   ```
2. **Start the React app:**
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:5173` by default (Vite).

## Features
- Modern UI with Tailwind CSS
- JWT Auth (login/register)
- Dashboard: search, filter, grid, cards
- Report lost/found items (with image upload)
- Item details, matching, notifications
- Admin panel (delete users/items)
- Dark mode toggle

## Environment Variables
- By default, API base URL is set to `http://localhost:5000/api` in `src/utils/api.js`.
- Update if backend runs elsewhere.

## Sample Dummy Data
- Register a user and add items using the UI.
- Use admin panel for moderation (login as admin user).

---

**Backend must be running for API calls to work.**
