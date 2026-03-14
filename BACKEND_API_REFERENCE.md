# 🔌 Backend API Quick Reference

## Base URL

```
http://localhost:8000/api
```

## Authentication

All protected endpoints require:

```
Authorization: Bearer <jwt_token>
```

---

## 📋 Endpoints Summary

| Method | Endpoint                        | Auth | Role    | Description      |
| ------ | ------------------------------- | ---- | ------- | ---------------- |
| POST   | `/auth/login`                   | ❌   | Any     | User login       |
| POST   | `/auth/register`                | ❌   | Student | Register student |
| GET    | `/books`                        | ✅   | Any     | Get all books    |
| GET    | `/books/:id`                    | ✅   | Any     | Get book by ID   |
| POST   | `/books`                        | ✅   | Admin   | Add new book     |
| GET    | `/books/:id/status`             | ✅   | Any     | Get book status  |
| POST   | `/books/:id/borrow`             | ✅   | Student | Borrow book      |
| POST   | `/books/:id/return`             | ✅   | Student | Return book      |
| GET    | `/books/categories`             | ✅   | Any     | Get categories   |
| GET    | `/books/authors`                | ✅   | Any     | Get authors      |
| GET    | `/users`                        | ✅   | Admin   | Get all users    |
| GET    | `/users/:userId/borrowed`       | ✅   | Any     | Get user's books |
| GET    | `/users/:userId/fine`           | ✅   | Any     | Get user's fine  |
| POST   | `/users/:userId/return/:bookId` | ✅   | Admin   | Accept return    |
| POST   | `/users/:userId/fine/accept`    | ✅   | Admin   | Accept fine      |

---

## 🔐 Authentication Endpoints

### POST `/api/auth/login`

```json
Request:
{
  "username": "admin",
  "password": "admin123",
  "role": "admin"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "admin1",
    "username": "admin",
    "role": "admin"
  }
}
```

### POST `/api/auth/register`

```json
Request:
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}

Response (201):
{
  "message": "Registration successful"
}
```

---

## 📚 Books Endpoints

### GET `/api/books`

```json
Response (200):
[
  {
    "id": "1",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "category": "Fiction",
    "isbn": "9780743273565",
    "isBorrowed": false,
    "borrowedBy": null
  }
]
```

### POST `/api/books` (Admin only)

```json
Request:
{
  "title": "Sapiens",
  "author": "Yuval Noah Harari",
  "category": "History",
  "isbn": "9780062316097"
}

Response (201):
{
  "id": "11",
  "title": "Sapiens",
  "author": "Yuval Noah Harari",
  "category": "History",
  "isbn": "9780062316097",
  "isBorrowed": false,
  "borrowedBy": null
}
```

---

## 👥 Users Endpoints

### GET `/api/users` (Admin only)

```json
Response (200):
[
  {
    "id": "user1",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "student",
    "borrowedBooks": ["2", "5", "8"],
    "fineAmount": 5.50
  }
]
```

### POST `/api/users/:userId/return/:bookId` (Admin only)

```json
Response (200):
{
  "message": "Return accepted successfully"
}
```

### POST `/api/users/:userId/fine/accept` (Admin only)

```json
Response (200):
{
  "message": "Fine payment accepted"
}
```

---

## 🔧 Required Response Fields

### Book Object

```typescript
{
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  isBorrowed: boolean;
  borrowedBy: string | null;
}
```

### User Object

```typescript
{
  id: string;
  username: string;
  email: string;
  role: "student" | "admin";
  borrowedBooks: string[];  // Array of book IDs
  fineAmount: number;
}
```

### Auth Response

```typescript
{
  token: string;
  user: {
    id: string;
    username: string;
    role: "student" | "admin";
  }
}
```

---

## 🛡️ CORS Configuration

Allow requests from:

```
http://localhost:3000  (development)
https://yourdomain.com (production)
```

Headers to allow:

```
Authorization, Content-Type
```

Methods to allow:

```
GET, POST, PUT, DELETE, OPTIONS
```

---

## 🧪 Test with cURL

### Login

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123","role":"admin"}'
```

### Get Books

```bash
curl -X GET http://localhost:8000/api/books \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Add Book

```bash
curl -X POST http://localhost:8000/api/books \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Sapiens","author":"Yuval Noah Harari","category":"History","isbn":"9780062316097"}'
```

---

## ⚠️ Important Notes

1. **Admin Credentials**: Hardcode `admin`/`admin123` in your database
2. **JWT Token**: Include user ID and role in token payload
3. **Password**: Hash passwords before storing (bcrypt recommended)
4. **borrowedBooks**: Store as array of book IDs in user document/table
5. **isBorrowed**: Update when book is borrowed/returned
6. **borrowedBy**: Set to user ID when borrowed, null when returned

---

## 📊 Sample Database Data

### Books

```json
[
  {
    "id": "1",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "category": "Fiction",
    "isbn": "9780743273565",
    "isBorrowed": false,
    "borrowedBy": null
  },
  {
    "id": "2",
    "title": "1984",
    "author": "George Orwell",
    "category": "Science Fiction",
    "isbn": "9780451524935",
    "isBorrowed": true,
    "borrowedBy": "user1"
  }
]
```

### Users

```json
[
  {
    "id": "admin1",
    "username": "admin",
    "email": "admin@library.com",
    "role": "admin",
    "borrowedBooks": [],
    "fineAmount": 0
  },
  {
    "id": "user1",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "student",
    "borrowedBooks": ["2", "5", "8"],
    "fineAmount": 5.5
  }
]
```

---

## ✅ Integration Checklist

- [ ] All endpoints implemented
- [ ] JWT authentication working
- [ ] CORS configured
- [ ] Admin credentials in database
- [ ] Password hashing implemented
- [ ] Error responses return proper status codes
- [ ] Token includes user ID and role
- [ ] borrowedBooks array updates correctly

---

**For detailed integration guide, see `BACKEND_INTEGRATION_COMPLETE.md`**
