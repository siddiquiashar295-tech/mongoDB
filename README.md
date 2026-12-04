# MERN CRUD App

## Project structure

- `client/` — React/Vite frontend
- `server/` — Express, Mongoose, and MongoDB REST API

## Prerequisites

Install MongoDB Community Server and MongoDB Compass, then start MongoDB locally. MongoDB may also be run through MongoDB Compass or an Atlas connection string.

## Setup

1. Update `server/.env`:
   - Local MongoDB: `MONGO_URI=mongodb://127.0.0.1:27017/mern_crud`
   - Atlas: use your Atlas connection string.

2. Start the backend:

```powershell
cd server
npm run dev
```

3. Start the frontend in another terminal:

```powershell
cd client
npm run dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

## API endpoints

- `GET /api/tasks` — get all tasks
- `POST /api/tasks` — create a task
- `PUT /api/tasks/:id` — update a task
- `DELETE /api/tasks/:id` — delete a task

Example POST body:

```json
{
  "title": "Learn MongoDB",
  "description": "Practice CRUD in mongosh and Compass"
}
```

## MongoDB tools

- **mongosh:** run `mongosh "mongodb://127.0.0.1:27017/mern_crud"`
- **Compass:** connect using `mongodb://127.0.0.1:27017`, then open the `mern_crud` database and `tasks` collection.
