# Library Management API

A REST API built with **Node.js, Express.js, MongoDB and Mongoose** for managing library books and student issue/return records.

## Features

- Create, read, update and delete books.
- Issue a book only when it exists and at least one copy is available.
- Automatically decrement available copies when a book is issued.
- List issue records with populated book details.
- Return an issued book and increment available copies.
- Prevent a returned issue record from being returned again.
- Request validation and consistent HTTP error responses.

## Requirements

- Node.js 18 or later
- MongoDB local server or MongoDB Atlas connection string
- Postman (for API testing)

## Setup

1. Open this folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root by copying `.env.example`.
4. Set `MONGO_URI` to your local MongoDB URI or Atlas connection string.
5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:5000/`. A JSON health message should appear.

> Never commit your real `.env` file or database credentials. `.env` is ignored by Git.

## API reference

Base URL: `http://localhost:5000`

### Books

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/books` | Add a book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get one book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

Create book body:

```json
{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "copies": 5
}
```

### Issue and return

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/issues` | Issue a book |
| GET | `/api/issues` | Get all issue records with book details |
| PUT | `/api/issues/:id/return` | Return a book |

Issue book body:

```json
{
  "studentName": "Aarav Sharma",
  "bookId": "REPLACE_WITH_BOOK_OBJECT_ID"
}
```

## HTTP status codes

- `200` — Successful read, update, delete or return.
- `201` — Resource created / book issued.
- `400` — Invalid input, unavailable copies or duplicate return.
- `404` — Book, issue record or route not found.
- `500` — Unexpected server error.

## Postman testing order

1. Create a book using `POST /api/books`.
2. Copy the returned `_id`.
3. List books using `GET /api/books`.
4. Get, update and delete a book using its ID (delete after other tests).
5. Issue a book using `POST /api/issues` and the book ID.
6. List issues using `GET /api/issues`; copy the issue `_id`.
7. Return it using `PUT /api/issues/:id/return`.
8. Try returning it again; the API should respond with `400`.

An importable Postman collection is available in `postman/LibraryAPI.postman_collection.json`. Set the collection variable `baseUrl` if your server uses a different port.

## Project structure

```text
LibraryAPI/
├── config/
│   └── db.js
├── controllers/
│   ├── bookController.js
│   └── issueController.js
├── models/
│   ├── Book.js
│   └── Issue.js
├── routes/
│   ├── bookRoutes.js
│   └── issueRoutes.js
├── postman/
│   └── LibraryAPI.postman_collection.json
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## GitHub submission

Create a public repository using the assignment's required naming format:

`LibraryAPI_Section_RollNo`

Then run:

```bash
git init
git add .
git commit -m "Build Library Management REST API"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Make sure `.env` and `node_modules/` are not committed.
