# Week 6 – The Core Data Layer

A NestJS + TypeScript + MongoDB/Mongoose backend for the Power Learn Project Week 6 assignment.

## Included features

- MongoDB Atlas connection through environment variables
- User schema with embedded profile and skills
- Community and Membership schemas
- Community CRUD endpoints
- User creation and lookup endpoints (to make membership testing possible)
- Join-community endpoint
- DTO validation using `ValidationPipe`
- Unique email, slug and compound membership indexes
- Friendly `409 Conflict` response for duplicate records/joins
- `400 Bad Request` for malformed MongoDB IDs
- Pagination on the community list
- Community members endpoint

## 1. Requirements

Install:
- Node.js (LTS)
- npm
- Visual Studio Code
- A free MongoDB Atlas account

## 2. Install dependencies

Open a terminal in this project folder and run:

```bash
npm install
```

## 3. Set up MongoDB Atlas

1. Sign in at https://www.mongodb.com/atlas.
2. Create a free cluster.
3. Under Database Access, create a database username and password.
4. Under Network Access, add your current IP address.
5. Select Connect → Drivers and copy the connection string.
6. Replace the placeholders in the connection string with your Atlas username, password and cluster address.

## 4. Create your .env file

Copy `.env.example` and name the copy `.env`.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Open `.env` and replace the sample `MONGODB_URI` with your real Atlas connection string.

Do not share your `.env` file and do not upload it to GitHub. The `.gitignore` file excludes it.

## 5. Run the backend

```bash
npm run start:dev
```

The API runs at:

`http://localhost:3000`

You should see a message that the application has started. If MongoDB connection fails, check the URI, database password, Atlas IP access list and internet connection.

## 6. API endpoints

### Users

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/users` | Create a user |
| GET | `/api/users` | List users |
| GET | `/api/users/:id` | Get one user |

Example create-user body:

```json
{
  "email": "amina@example.com",
  "displayName": "Amina W.",
  "role": "member",
  "profile": {
    "bio": "Bookkeeper",
    "location": "Kileleshwa",
    "skills": [
      { "name": "Bookkeeping", "verified": false }
    ]
  }
}
```

### Communities

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/communities` | Create a community |
| GET | `/api/communities` | List communities |
| GET | `/api/communities?page=1&limit=10` | Paginated community list |
| GET | `/api/communities/:id` | Get one community |
| PATCH | `/api/communities/:id` | Update a community |
| DELETE | `/api/communities/:id` | Delete a community |
| GET | `/api/communities/:id/members` | List community members |

Example create-community body:

```json
{
  "name": "Umoja Residents",
  "description": "A community for Umoja residents.",
  "type": "estate"
}
```

The slug is generated from the community name.

### Memberships

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/memberships/join` | Join a community |

Example join body (use real IDs returned by the API):

```json
{
  "userId": "REPLACE_WITH_USER_OBJECT_ID",
  "communityId": "REPLACE_WITH_COMMUNITY_OBJECT_ID",
  "role": "member"
}
```

## 7. Suggested test order

Use Postman, Insomnia or another API client:

1. Create a user using `POST /api/users`.
2. Copy the returned user `_id`.
3. Create a community using `POST /api/communities`.
4. Copy the returned community `_id`.
5. Join using `POST /api/memberships/join`.
6. Try joining the same community with the same user again. It should return `409 Conflict`.
7. Try a malformed ID. It should return `400 Bad Request`.
8. Try creating a community with a name shorter than 3 characters. Validation should reject it.

## 8. GitHub safety checklist

Before pushing:
- Confirm `.env` contains your real connection string locally.
- Confirm `.env` is ignored by Git.
- Confirm `.env.example` contains placeholders only.
- Never paste your real database password into a public repository, screenshot or assignment comment.

## Important project note

This is a standalone `apps/api`-style backend project. If your lecturer supplied an existing repository with a different structure, integrate these files into that repository rather than replacing unrelated frontend or course files.
