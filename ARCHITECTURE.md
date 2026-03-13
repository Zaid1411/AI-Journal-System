# System Architecture

## Overview

The AI Journal System is designed as a **simple full-stack architecture** with three main layers:

1. Frontend (React UI)
2. Backend API (Node.js + Express)
3. Database and AI Services

Architecture Flow:

User → React Frontend → Express API → SQLite Database / Gemini AI

---

## Frontend Layer

The frontend is built using **React** and provides the user interface for:

* Writing journal entries
* Viewing past entries
* Requesting AI analysis
* Viewing insights

The frontend communicates with the backend using **REST API requests via Axios**.

---

## Backend Layer

The backend is implemented using **Node.js with Express**.

Responsibilities include:

* Handling API requests
* Storing journal entries
* Calling Gemini AI for text analysis
* Aggregating journal insights
* Rate limiting for security

The backend exposes several endpoints:

* POST /api/journal
* GET /api/journal/:userId
* POST /api/journal/analyze
* GET /api/journal/insights/:userId

---

## Database Layer

The system uses **SQLite** for local data storage.

Journal entries contain:

* userId
* ambience
* text
* emotion
* keywords
* summary
* createdAt timestamp

SQLite was chosen because:

* Lightweight
* Easy local setup
* Suitable for small-scale systems

---

# Scaling to 100k Users

To support large-scale usage, the system could be scaled by:

1. Deploying multiple backend instances behind a load balancer
2. Replacing SQLite with a scalable database such as PostgreSQL
3. Using Redis for caching frequently accessed data
4. Moving AI analysis to asynchronous workers

This allows horizontal scaling while maintaining performance.

---

# Reducing LLM Cost

LLM usage cost can be reduced using several strategies:

1. Caching AI analysis results so repeated text does not trigger new AI calls
2. Limiting API requests with rate limiting
3. Sending shorter prompts to the AI model
4. Using cheaper models for simple analysis tasks

These optimizations significantly reduce overall LLM usage cost.

---

# Caching Repeated Analysis

When the same journal text is analyzed multiple times, the backend first checks the database:

If analysis already exists:
Return stored result.

If analysis does not exist:
Call Gemini AI and store the result.

Flow:

Request → Cache Check →
If exists → return cached result
Else → call AI → save result → return response

This reduces latency and cost.

---

# Protecting Sensitive Journal Data

Journal data may contain personal information, so several protections are recommended:

* Encrypt data at rest
* Use HTTPS for secure communication
* Implement authentication and user isolation
* Restrict database access
* Avoid logging sensitive content

These measures protect user privacy and data security.

---

# Deployment Architecture

The system includes **Docker containerization** for backend deployment.

Docker allows:

* Consistent environment setup
* Easy deployment
* Simplified dependency management

Containers can later be deployed to platforms like:

* AWS
* Render
* Fly.io
* Kubernetes

---

# Conclusion

The AI Journal System demonstrates a scalable full-stack architecture integrating modern technologies such as React, Node.js, SQLite, and Gemini AI while incorporating performance optimizations like caching and rate limiting.
