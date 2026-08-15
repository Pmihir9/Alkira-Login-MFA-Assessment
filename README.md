# Alkira Take-Home Assessment: Login + MFA

A mock authentication experience built with React demonstrating login, MFA, form
validation, and role-based access control.

## Technologies Used

- **React 19** + **Vite** — app tooling / dev server
- **React Router v7** — client-side routing between Login, Signup, MFA, and the
  protected dashboard
- **React Context API** — global auth state (no Redux; unnecessary for this scope)
- Plain CSS (no UI library) — kept dependencies minimal for a take-home

## Setup / Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

## Mock User Credentials / Roles

| Email               | Password    | Role        |
|---------------------|-------------|-------------|
| admin@alkira.com    | Admin123!   | read-write  |
| viewer@alkira.com   | Viewer123!  | read-only   |

**Mock MFA code:** `123456` (shown directly on the MFA screen for demo purposes —
in a real product this would be emailed/texted and never displayed in the UI).

## How to Test the Login/MFA Flow

1. Go to `/login`, sign in with either mock user above.
2. Try invalid input first (empty fields, malformed email, wrong password) to
   see validation messages.
3. On success, you're routed to `/mfa`. Enter an incorrect code to see the
   error, then enter `123456` to proceed.
4. You land on `/protected`. Try the "Add Item" button and any "Delete"
   buttons:
   - As **admin@alkira.com** (read-write): Add is enabled, Delete buttons are
     visible on every item.
   - As **viewer@alkira.com** (read-only): Add is disabled, Delete buttons
     are hidden entirely.
5. Try navigating directly to `/protected` or `/mfa` in a fresh tab without
   logging in — you get redirected back to `/login`.
6. Use "Log Out" on the dashboard to reset the flow.
7. From `/login`, click "Sign up" to see the separate signup screen (does not
   create a real account — simulates success and redirects to `/login`).

## Testing Approach

Given the take-home timeline, I prioritized manually testing the critical
auth flows over writing an automated test suite. Manual test cases verified:

- Submitting the login form with empty fields → shows required-field errors
- Submitting a malformed email → shows an email-format error
- Submitting correct-format but wrong credentials → shows "Invalid email or
  password"
- Entering the wrong MFA code → shows "Invalid verification code," stays on
  the MFA screen
- Entering the correct MFA code → proceeds to the protected dashboard
- Refreshing the page mid-MFA-flow → auth state resets (in-memory only, by
  design — see Known Limitations), user is returned to login
- Navigating directly to `/protected` or `/mfa` via URL without being
  authenticated → redirected to `/login`
- Logging in as the read-write user → Delete buttons visible, Add enabled
- Logging in as the read-only user → Delete buttons hidden, Add disabled
- Logging out → auth state clears, redirected to `/login`

With more time, I'd add automated tests (Vitest + React Testing Library) for
the `AuthContext` state machine and form validation logic specifically, since
those are the highest-value/highest-risk pieces of logic to protect against
regressions.

## Key Design Decisions & Assumptions

- **State machine for auth stage** (`loggedOut → awaitingMfa → authenticated`)
  lives in `AuthContext`, giving a single source of truth for "where is this
  user in the flow" instead of scattering booleans across components.
- **Route guarding** is done via a `<ProtectedRoute>` wrapper component
  (`src/components/ProtectedRoute.jsx`) rather than checks duplicated in every
  page — this pattern scales cleanly if more protected routes were added.
  The MFA page also self-guards against being reached without a prior
  successful password check.
- **Access control** is enforced with a single derived boolean (`canEdit`)
  computed from `user.role`, checked by every edit-related UI element. Both
  patterns mentioned in the spec are demonstrated intentionally: Delete
  buttons are **hidden** for read-only users, while Add is **shown but
  disabled** — a deliberate trade-off: hiding avoids clutter for a feature a
  user will never access, while disabling shows what's possible but locked,
  which can help with discoverability.
- **Auth state is in-memory only** (React state, no localStorage/cookies) —
  refreshing the page logs you out. This was a deliberate scope decision for
  a take-home; a real app would persist a session token securely
  (ideally an httpOnly cookie) and validate it server-side.
- **Client-side-only validation and "backend"** — `mockUsers.js` simulates a
  user database and there's no real network call. In production, credential
  checking and MFA verification would happen server-side; client-side
  validation here is purely for UX responsiveness, not security.
- **Passwords stored in plaintext in mock data** — acceptable only because
  this is a demo with no real backend; flagging explicitly since it would
  never be acceptable in production.

## Known Limitations

- No persistence — auth state resets on page refresh.
- Signup doesn't actually create a usable account (per spec, "full
  registration is not required").
- Only two hardcoded roles/users; no admin UI to manage users.
- MFA code is fixed/displayed on-screen rather than dynamically generated and
  delivered out-of-band.
- No automated test suite (see Testing Approach above).
- No "forgot password" flow — out of scope per the spec's objective.

## Screenshots
### Login
![Admin login](screenshots/admin_login.png)

### MFA — Failed Attempt
![MFA fail](screenshots/admin_MFA_Fail.png)

### Protected Dashboard — Read/Write (Admin)
![Admin dashboard](screenshots/admin_dashboard.png)

### Login — Viewer
![Viewer login](screenshots/viewer_login.png)

### MFA — Successful Verification (Viewer)
![Viewer MFA pass](screenshots/viewer_MFA_Pass.png)

### Protected Dashboard — Read-Only (Viewer)
![Viewer dashboard](screenshots/viewer_dashboard.png)

Additional Screenshots avaliable to show

## AI Usage
This project was built collaboratively with Claude,Claude explained certain concepts such as 
React hooks, Context API, route guarding that can be used for this project.


