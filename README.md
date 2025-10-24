# MERN Blogging Platform

A full-featured blogging platform built with the MERN stack.

## Features
- User authentication (JWT)
- Rich text blog editor (React Quill, Cloudinary uploads)
- Comments, likes, nested replies
- Search & filtering
- Profile pages
- Admin dashboard
- Bookmarks, reading time, view counter

## Tech Stack
- Frontend: React.js, Redux, Tailwind CSS, React Quill
- Backend: Node.js, Express.js, MongoDB (Mongoose)
- Tools: GitHub, Cloudinary, Postman

## Setup
See `.env.example` files in `server` and `client` for environment variables.

## Development
- Backend: `cd server && npm install && npm run dev`
- Frontend: `cd client && npm install && npm run dev`

# Modern Blogging Platform – Project Specification

**Tech Stack:**  
- Frontend: React.js, Redux, TailwindCSS, React-Quill  
- Backend: Node.js, Express.js, MongoDB  
- Image Upload: Cloudinary

---

## Core Features

### 1. Authentication
- JWT-based signup, login, and logout.
- User roles: `user` and `admin`.
- Secure routes: Only authenticated users can create, edit, or delete blogs.

### 2. Blog Management
- Create, edit, delete, and view blogs.
- Rich text editing with React-Quill.
- Image upload and display via Cloudinary integration.

### 3. Frontend UI
- Responsive, clean, minimal Medium-style design using Tailwind CSS.
- Homepage: List of blog posts (title, author, date, tags, likes, comment count).
- Single post page: Full content, author info, comments section.
- Profile page: User’s authored blogs.
- Admin dashboard: Manage posts and users.

### 4. Interactions
- Like/unlike system for blogs.
- Comment and reply system.
- Search bar to filter blogs by title, category, or tags.
- Category filter buttons.

### 5. Backend API
- RESTful APIs for blogs, users, likes, comments, and search.
- Proper error handling and validation.
- Environment variables for sensitive keys and database connection.

### 6. State Management
- Use Redux for global state (auth, blogs, user, etc.).

### 7. Styling
- Tailwind CSS for a professional, light, Medium-inspired theme.

### 8. Testing & Deployment
- Include a Postman collection for API testing.
- Production-ready build instructions.

---

**Starter Codebase Includes:**  
- ✅ Authentication system  
- ✅ Blog schema & APIs  
- ✅ React-Quill integration  
- ✅ Search, filters, likes, comments  
- ✅ Clean UI with Tailwind  
- ✅ Admin dashboard setup
