# Backend (server)

This is the Node.js + Express.js + MongoDB + Cloudinary backend for the Medium-style blogging platform.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file with your MongoDB URI, JWT secret, and Cloudinary credentials.
3. Start the development server:
   ```bash
   npm run dev
   ```

## Features
- JWT authentication (user/admin)
- Blog CRUD with image upload (Cloudinary)
- Likes, comments, search, filters
- Profile, admin dashboard
- RESTful APIs, error handling
