# Note-Taking App

## Overview

This is a full-stack Note-Taking application built using Node.js, Express.js, MongoDB, Mongoose, and vanilla JavaScript.

The application allows users to:

- Register an account
- Log in
- Create notes
- View their notes
- Delete notes
- Log out

Each user can only access and manage their own notes.

---

## Technologies Used

Back-End:
- Node.js
- Express.js
- MongoDB
- Mongoose
- express-session
- connect-mongo

Front-End:
- HTML
- CSS
- Vanilla JavaScript (Fetch API)

---

## Project Structure

note-taking-app/
│
├── controllers/
├── middleware/
├── models/
├── routes/
├── public/
│   ├── index.html
│   ├── app.js
│   └── styles.css
│
├── server.js
├── package.json
├── .env

---

## Setup Instructions

1. Clone the repository

git clone <your-repo-link>
cd note-taking-app

2. Install dependencies

npm install

3. Create a .env file in the root directory

Add the following:

PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/note_app
SESSION_SECRET=change_me_later

Make sure MongoDB is running locally.

4. Run the application

npm run dev

or

npm start

5. Open in browser

http://localhost:3000

---

## API Endpoints

Authentication

POST /api/auth/register  
Registers a new user.

POST /api/auth/login  
Logs in an existing user.

POST /api/auth/logout  
Logs out the current user.

GET /api/auth/me  
Returns the currently logged-in user.

---

Notes (Protected Routes)

GET /api/notes  
Returns all notes for the logged-in user.

POST /api/notes  
Creates a new note.

PUT /api/notes/:id  
Updates an existing note.

DELETE /api/notes/:id  
Deletes a note.

---

## Validation and Error Handling

- Email must be valid.
- Password must be at least 6 characters.
- Note title and content cannot be empty.
- Users cannot access notes that do not belong to them.
- Protected routes return 401 if not authenticated.
- Invalid requests return clear error messages.

---

## Challenges Faced

One of the biggest challenges was debugging route handler errors when functions were not exported correctly. Express requires route handlers to be actual functions, and if a file exports the wrong thing or nothing at all, the server crashes.

Another challenge was configuring session storage using connect-mongo and understanding how environment variables work with dotenv.

Testing API endpoints manually in the browser console helped me understand how the front-end and back-end communicate using REST APIs.

---

## What I Learned

- How to structure a full-stack Express application
- How to build RESTful API endpoints
- How to connect MongoDB using Mongoose models
- How to implement authentication with sessions
- How to protect routes
- How to integrate front-end fetch requests with back-end routes

---

## Future Improvements

- Add edit functionality to the front-end UI
- Improve styling and user experience
- Add search functionality
- Add password reset functionality