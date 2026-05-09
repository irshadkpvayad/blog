# QalamBlog - Modern Blog Platform

A fully functional, modern blog platform built with React, Node.js, Express, and Firebase.

## Features
- Google Authentication only (Firebase)
- Admin Panel for the main user (geektyle8@gmail.com)
- Public Blog with trending/latest posts
- Dashboard for users to request posts
- Admin moderation (approve/reject post requests)
- Comments and Ratings
- Responsive, Glassmorphism UI (Tailwind CSS)

## Prerequisites
- Node.js (v18+)
- Firebase Account (with Firestore, Authentication, and Storage enabled)

## Setup Instructions

### 1. Firebase Configuration
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Create a new project.
3. Enable **Google Authentication**.
4. Create a **Firestore Database** (start in production or test mode).
5. Enable **Firebase Storage**.
6. Go to Project Settings > Service Accounts, generate a new private key, and save the JSON file.

### 2. Backend Setup
1. Open the `server` directory.
2. Run `npm install`.
3. Create a `.env` file based on `.env.example` and fill in the Firebase Admin credentials from the JSON file you downloaded.
4. Run `npm start` or `npm run dev` to start the backend on port 5000.

### 3. Frontend Setup
1. Open the `client` directory.
2. Run `npm install` (Use `npm install --legacy-peer-deps` if there are conflict issues).
3. Create a `.env` file based on `.env.example` and fill in the Firebase Client configuration (found in Project Settings > General > Your Apps).
4. Run `npm run dev` to start the Vite development server.

## Default Admin
The application automatically grants admin privileges to the user with the email `geektyle8@gmail.com`. Ensure you log in with this Google account to access the Admin Panel.
