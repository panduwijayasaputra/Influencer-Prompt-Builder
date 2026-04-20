# Backend Design — Multi-User Personalization

**Date:** 2026-04-20

## Goals

- Save personalization for multiple users
- Multi-character (LoRA model) support
- Google Auth
- Custom presets (named dropdown combinations)
- Favorites + auto-logged history

---

## Architecture

```
Frontend (React + Vite)
        │
        │ HTTPS + JWT
        ▼
Express API (Node.js)
        │
        ├── Google OAuth 2.0 (google-auth-library)
        │
        └── PostgreSQL
```

**Auth flow:**
1. User clicks "Sign in with Google" on the frontend
2. Google returns an ID token to the frontend
3. Frontend sends the ID token to `POST /auth/google`
4. Backend verifies it with Google, upserts the user, returns a signed JWT
5. Frontend stores JWT in `localStorage`, sends as `Authorization: Bearer <token>`

**Key decisions:**
- No Passport.js — `google-auth-library` only, keeps it lean
- JWT is stateless — no session table
- Characters are a string field (e.g. `"lunadira"`) — hardcoded in frontend, no characters table
- All user data scoped by `user_id + character`

---

## Database Schema

```sql
-- Users (created on first Google login)
users
  id          UUID PRIMARY KEY
  google_id   TEXT UNIQUE NOT NULL
  email       TEXT NOT NULL
  name        TEXT
  avatar_url  TEXT
  created_at  TIMESTAMPTZ DEFAULT now()

-- Named preset combinations
presets
  id          UUID PRIMARY KEY
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE
  character   TEXT NOT NULL  -- e.g. "lunadira"
  name        TEXT NOT NULL  -- user-given name
  selections  JSONB NOT NULL -- { outfit, makeup, scene, pose, camera }
  created_at  TIMESTAMPTZ DEFAULT now()
  updated_at  TIMESTAMPTZ DEFAULT now()

-- Every generated prompt (auto-logged)
history
  id            UUID PRIMARY KEY
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE
  character     TEXT NOT NULL
  selections    JSONB NOT NULL
  prompt        TEXT NOT NULL
  neg_prompt    TEXT NOT NULL
  is_favorite   BOOLEAN DEFAULT false
  created_at    TIMESTAMPTZ DEFAULT now()
```

**Notes:**
- `selections` as JSONB — flexible, no migration needed when frontend adds dropdowns
- `is_favorite` lives on `history` — no separate favorites table
- Favorites are history entries with `is_favorite = true`

---

## API Endpoints

```
POST   /auth/google              # verify Google ID token, return JWT

GET    /me                       # get current user profile

# Presets
GET    /presets?character=X      # list user's presets for a character
POST   /presets                  # create preset
PUT    /presets/:id              # rename or update selections
DELETE /presets/:id              # delete preset

# History
GET    /history?character=X&page=1&limit=20   # paginated history
POST   /history                               # log a generated prompt
PATCH  /history/:id/favorite                  # toggle is_favorite
DELETE /history/:id                           # delete one entry

# Favorites (filtered history)
GET    /history?character=X&favorite=true
```

All routes except `POST /auth/google` require `Authorization: Bearer <token>`.

---

## Project Structure

```
backend/
├── src/
│   ├── index.js          # Express app entry, middleware setup
│   ├── db.js             # PostgreSQL pool (pg)
│   ├── auth.js           # Google token verify + JWT sign/verify
│   ├── routes/
│   │   ├── auth.js       # POST /auth/google
│   │   ├── me.js         # GET /me
│   │   ├── presets.js    # CRUD /presets
│   │   └── history.js    # /history + favorite toggle
│   └── middleware/
│       └── requireAuth.js
├── migrations/
│   └── 001_init.sql
├── .env                  # DB_URL, JWT_SECRET, GOOGLE_CLIENT_ID
├── package.json
└── Dockerfile
```

## Dependencies

```
express
pg
jsonwebtoken
google-auth-library
cors
dotenv
```

No ORM — raw `pg` queries.
