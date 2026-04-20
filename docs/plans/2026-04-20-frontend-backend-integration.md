# Frontend ↔ Backend Integration Design

**Date:** 2026-04-20

## Goals

- Gate the app behind Google Auth (no guest mode)
- Replace hardcoded sidebar presets with user-managed presets from the backend
- Add History tab with auto-save on main prompt copy and favorites toggle
- Restore full dropdown state when clicking any history or preset entry

---

## Auth

### Flow
1. On mount, check `localStorage` for a JWT
2. If none → show a centered, non-dismissible login modal with the Google Sign-In button
3. Google GSI returns an ID token → `POST /auth/google` → backend returns `{ token, user }`
4. Store JWT in `localStorage`, hide modal, render app
5. Header shows user avatar + name (top-right) with logout (clears localStorage, re-shows modal)

### Implementation
- Load Google GSI via `<script>` in `index.html`
- `useAuth` hook: `{ user, token, login, logout }`
- All API calls attach `Authorization: Bearer <token>`
- Character is hardcoded as `"lunadira"` throughout

---

## Left Sidebar — Tabbed Panel

Replaces the existing hardcoded `PRESETS` sidebar entirely.

### Presets Tab
- Fetch: `GET /presets?character=lunadira`
- "Save current as preset…" button at top → inline name input → `POST /presets`
- Each preset: name label + delete button (`DELETE /presets/:id`)
- Click → calls existing `applyPreset` logic with `selections` JSONB restored to state

### History Tab
- Fetch: `GET /history?character=lunadira&page=1&limit=20`
- "Favorites only" toggle → `GET /history?character=lunadira&favorite=true`
- Each entry: outfit + scene labels (derived from `selections`) + star toggle (`PATCH /history/:id/favorite`) + delete (`DELETE /history/:id`)
- Click → restores all dropdown state AND updates the prompt output panel
- Auto-refreshes after a new history entry is saved

---

## Auto-Save to History

Triggered **only** when the user copies the **Main Prompt**.

**Payload:**
```json
{
  "character": "lunadira",
  "selections": {
    "outfitId": "...", "makeupId": "...", "sceneId": "...",
    "poseId": "...", "cameraId": "...", "hairstyleId": "...",
    "shotTypeId": "...", "expressionId": "...", "eyeDirectionId": "...",
    "energyId": "...", "lightingId": "...", "moodId": "...",
    "outfitOn": true, "makeupOn": true, ...
  },
  "prompt": "<mainPrompt>",
  "neg_prompt": "<negativePrompt>"
}
```

- Silent / fire-and-forget — no loading state, errors logged to console only
- Negative Prompt and JSON copy buttons do **not** trigger a save
- History tab auto-refreshes on success

---

## New Files

```
frontend/src/
  hooks/
    useAuth.js          # JWT state + login/logout
    useApi.js           # fetch wrapper with auth header
  components/
    LoginModal.jsx      # centered non-dismissible Google Sign-In modal
    Sidebar.jsx         # tabbed panel: Presets | History
    PresetsTab.jsx      # preset list + save UI
    HistoryTab.jsx      # history list + favorites filter
```

---

## API Summary

| Action | Endpoint |
|---|---|
| Google auth | `POST /auth/google` |
| Get user | `GET /me` |
| List presets | `GET /presets?character=lunadira` |
| Save preset | `POST /presets` |
| Delete preset | `DELETE /presets/:id` |
| List history | `GET /history?character=lunadira` |
| Favorites only | `GET /history?character=lunadira&favorite=true` |
| Log prompt | `POST /history` |
| Toggle favorite | `PATCH /history/:id/favorite` |
| Delete history | `DELETE /history/:id` |

---

## What Does NOT Change

- `App.jsx` dropdown state, prompt assembly logic, FIXED_PREFIX/SUFFIX
- All existing category data arrays (OUTFITS, MAKEUPS, etc.)
- Right panel output (Main Prompt, Negative Prompt, JSON)
- Motion tab
- Inline styles / Tailwind approach
