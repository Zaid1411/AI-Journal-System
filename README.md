# AI Journal System

## Overview

AI Journal System is a full-stack web application that allows users to write personal journal entries and receive AI-generated insights such as emotion detection, keywords, and summaries.

The system uses **React for the frontend**, **Node.js + Express for the backend**, **SQLite for storage**, and **Google Gemini AI** for journal analysis.

---

## Features

### Core Features

* Write and save journal entries
* Retrieve previous journal entries
* AI analysis of journal text
* Emotion detection
* Keyword extraction
* Automatic summary generation

### Insights

The system also provides:

* Total journal entries
* Most common emotion
* Most used ambience
* Recent keywords

---

## Tech Stack

**Frontend**

* React
* Axios
* Basic CSS

**Backend**

* Node.js
* Express.js

**Database**

* SQLite (better-sqlite3)

**AI Integration**

* Google Gemini API

**Infrastructure**

* Docker container setup

---

## API Endpoints

### Create Journal Entry

POST /api/journal

Example body:

{
"userId": "1",
"ambience": "forest",
"text": "I feel peaceful walking through the forest after rain."
}

---

### Get User Journals

GET /api/journal/:userId

Example:

/api/journal/1

---

### Analyze Journal Entry

POST /api/journal/analyze

Body:

{
"text": "I feel peaceful walking through the forest after rain."
}

Returns:

{
"emotion": "calm",
"keywords": ["peace","nature"],
"summary": "User felt relaxed during the session"
}

---

### Insights API

GET /api/journal/insights/:userId

Returns aggregated insights about the user's journaling habits.

---

## Running the Project

### Run Backend

cd backend
npm install
node server.js

Server runs on:

http://localhost:3001

---

### Run Frontend

cd frontend/journal-ui
npm install
npm start

Frontend runs on:

http://localhost:3000

---

## Docker Setup

To run the backend using Docker:

docker compose up --build

This builds the container and runs the backend server.

---

## Bonus Features Implemented

* Rate limiting for API protection
* Cached AI analysis results to reduce repeated LLM calls
* Docker container setup for easy deployment

---

## Future Improvements

* User authentication
* Advanced analytics dashboard
* Journal sentiment trends
* Cloud database deployment

---

## Author

Muhammed Zaid
AI Journal System – Full Stack Assignment
