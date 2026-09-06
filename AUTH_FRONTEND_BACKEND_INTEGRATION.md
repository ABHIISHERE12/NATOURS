 Natours Authentication Integration

This document describes how to connect the existing React frontend to the existing Express authentication API in **this** repository. It is based on the current source, not a generic JWT tutorial.

**Scope:** frontend authentication wiring only. Do not refactor the app, redesign the UI, invent new backend auth (cookies, refresh tokens, `/me`, logout routes), or treat `GET /api/v1/users` as the logged-in user.

---

## Current Architecture

### Backend authentication flow

The API lives under `starter/`. `starter/server.js` loads `starter/config.env` via dotenv, connects MongoDB, and listens on `process.env.PORT || 3000` (config sets `PORT=3000`). `starter/app.js` applies `express.json()` and mounts:

- `/api/v1/tours` → `starter/routes/tourRoutes.js`
- `/api/v1/users` → `starter/routes/userRoutes.js`

There is **no** `cors` middleware, **no** `cookie-parser`, and **no** `res.cookie`. Auth is **stateless JWT in the JSON body**. Protected routes expect `Authorization: Bearer <token>` only (`authController.protect` in `starter/controllers/authController.js`).

User auth routes in `starter/routes/userRoutes.js`:

| Method | Path | Handler |
| --- | --- | --- |
| POST | `/api/v1/users/signUp` | `authController.signUp` |
| POST | `/api/v1/users/login` | `authController.login` |

There is **no** logout, forgot-password, reset-password, update-password, or `/me` route.

`signToken` signs `{ id: userId }` with `process.env.JWT_SECRET` and `expiresIn: process.env.JWT_EXPIRESIN` (config value `90d`). There is **no** refresh token.

**Signup (`signUp`):** if `name`, `email`, `password`, or `confirmPassword` is missing, responds **400** `{ message: 'Enter all the required fields' }` (no JSend `status`). Otherwise `User.create` with those four fields, then **201**:

```json
{
  "status": "success",
  "token": "<jwt>",
  "data": { "user": "<mongoose document>" }
}
```

Passwords are hashed in `starter/models/userModel.js` with `bcrypt.hash(..., 12)` on save. Schema field is `confirmPassword`. The pre-save hook sets `this.passwordConfirm = undefined`, which does **not** clear `confirmPassword`. `password` has `select: false`, which applies to **queries**, not necessarily to the document returned from `User.create`. UNKNOWN — needs verification whether the signup JSON includes the password hash in your running Mongoose version. Do not display or persist `password` / `confirmPassword` on the client.

**Login (`login`):** reads `{ email, password }` from `req.body`. Missing either → `AppError` **400** `"Please provide email and password"`. Then:

```js
const user = await User.findOne({ email }).select('+password');
const correct = await user.correctPassword(password, user.password);
```

If no user exists, `user` is null and `user.correctPassword` throws. That is caught by `catchAsync` and becomes a **500** in development (`errorController.sendErrorDev`), **not** the **401** `"incorrect email or password"` that only runs if both `user` and `correctPassword` succeed in being evaluated. Wrong password for an **existing** email should be **401**. Success is **200** `{ "status": "success", "token": "<jwt>" }` with **no user object**.

**Protect:** token only from `req.headers.authorization` starting with `Bearer`. Missing token → **401** `"You are not logged in"`. JWT verify uses `JWT_SECRET`. User missing → **401** `"The user does not exists"`. `changedPasswordAfter` if `passwordChangedAt` is set; that field is not set on signup/login today.

`protect` is used on `GET /api/v1/tours`, `GET /api/v1/tours/:id`, `PATCH /api/v1/tours/:id`, and `DELETE /api/v1/tours/:id` (`starter/routes/tourRoutes.js`). Delete also uses `restrictTo('admin')`, which checks `req.user.roles` while the schema field is `role`. That mismatch is **out of scope** for this integration.

`starter/controllers/userController.js` reads static `starter/dev-data/data/users.json`. It is **not** Mongo `User`. Do **not** call `GET /api/v1/users` or `GET /api/v1/users/:id` to load the session user.

**Errors:** `AppError` sets `status` to `fail` or `error` plus `message`. In `NODE_ENV=development` (`config.env` currently `development`), `sendErrorDev` returns `{ status, message, stack, error }`. Signup missing-fields response is a special case without `status`. Duplicate email is a Mongo `11000` error; in development that is the raw error, not a dedicated “email taken” JSON.

**Tests:** `starter/package.json` has `"test": "echo \"Error: no test specified\" && exit 1"`. There are **no** authentication tests.

**bcrypt:** `require('bcrypt')` is in `starter/models/userModel.js`. The dependency is listed in the **repo-root** `package.json`, not in `starter/package.json`. UNKNOWN — needs verification whether `cd starter && npm install` / `npm run dev` can resolve `bcrypt`. If it cannot, signup and login will fail before any frontend work matters.

### Frontend authentication flow

The frontend under `Frontend/` currently **does not implement authentication**.

- `Frontend/src/App.jsx` routes: `/`, `/treks`, `/treks/:slug`. No `/login`, `/signup`, or account route.
- `Frontend/src/main.jsx` renders `App` with no auth provider.
- No AuthContext, Redux, Zustand, or auth hooks.
- No `fetch`/`axios` API module. `Frontend/package.json` has `react`, `react-dom`, `react-router-dom` only (no axios).
- No `localStorage` / `sessionStorage` token handling.
- No `.env` / `VITE_*` API base URL. `Frontend/vite.config.js` has **no** `server.proxy`.
- Catalog data is static: `Frontend/src/data/treks.js` (`treksData`), used by `FeaturedTours.jsx`, `TreksPage.jsx`, `TrekDetailPage.jsx`. The UI does **not** call `GET /api/v1/tours`.

The only auth-looking UI is in `Frontend/src/components/MenuDrawer.jsx`: an `<a href="#login" className="menu-auth-btn">` labeled “Login / Sign Up”. That is a hash link, not a route. `MenuDrawer` is used on `TreksPage.jsx` and `TrekDetailPage.jsx` only.

Home (`Hero.jsx`) uses `HeaderNavigation.jsx` and a MENU button that toggles `isMenuOpen` on `HeaderNavigation`, **not** `MenuDrawer`. There is **no** login control on `/`.

`#profile`, `#bookings`, and `#wishlist` in `MenuDrawer` are also hashes, not authenticated pages.

Existing CSS to reuse: `.menu-auth-btn`, `.menu-auth-section` in `Frontend/src/index.css`.

### Integration gaps

1. Frontend has no login/signup forms. Backend expects `POST /api/v1/users/signUp` with `{ name, email, password, confirmPassword }` and `POST /api/v1/users/login` with `{ email, password }`. Path is `/signUp` (camelCase), not `/signup`.
2. Login returns **token only**. There is no `/me`. JWT payload is `{ id }` plus standard `iat`/`exp`. After login, name/email **cannot** be loaded from the API without a backend change (out of scope). After signup, `data.user` may be used if password fields are stripped.
3. No logout endpoint. Logout = delete the client-stored JWT.
4. Backend has no CORS. A browser origin of Vite (typically `http://localhost:5173`, UNKNOWN if the port is customized) calling `http://localhost:3000` will fail unless you add a **Vite proxy** (frontend-only) or later add CORS (backend change; avoid for this pass).
5. `protect` requires `Authorization: Bearer`. Do not assume cookies or `credentials: 'include'` authenticate the user.
6. `#login` does nothing. Home has no path to login at all.
7. Static trek pages can stay public. Proving authenticated requests means calling a `protect`ed API (e.g. `GET /api/v1/tours`) with the Bearer header — **not** replacing `treks.js` in this pass.

### Authentication flow after integration

```
Frontend Login form (/login)
  → POST /api/v1/users/login  { email, password }
     (browser URL: same-origin /api/v1/... via Vite proxy → Express :3000)
  → authController.login
  → User.findOne({ email }).select('+password') + bcrypt.compare
  → signToken(user._id)
  → 200 { status: 'success', token }
  → frontend stores token (localStorage) and sets React auth state
  → subsequent API calls send Authorization: Bearer <token>
  → GET /api/v1/tours  (authController.protect) as authenticated-request proof
  → Logout: clear localStorage + React state (no backend logout)
```

Signup:

```
Frontend Signup form (/signup)
  → POST /api/v1/users/signUp  { name, email, password, confirmPassword }
  → User.create + bcrypt hash + signToken
  → 201 { status: 'success', token, data: { user } }
  → store token; optionally store a sanitized user snapshot (never password)
```

---

# 10 Implementation Steps

## Step 1 — Point the Vite dev server at the existing API without CORS

**WHAT**

Add a Vite dev proxy so browser requests to `/api` are forwarded to the Express app on port 3000. Add a frontend env variable for the API prefix used by fetch helpers.

In `Frontend/vite.config.js`, use a `server.proxy` entry equivalent to:

- key: `/api`
- target: `http://localhost:3000`
- `changeOrigin: true`

In a new `Frontend/.env` (Vite convention; this file does not exist today):

```
VITE_API_BASE_URL=/api/v1
```

Do **not** put `JWT_SECRET`, `DB`, or `DB_PASSWORD` in any frontend env file. Those belong only in `starter/config.env`.

**WHERE**

- `Frontend/vite.config.js` (currently plugins only)
- `Frontend/.env` (new)
- Optionally `Frontend/.env.example` with the same key and no secrets

**WHY**

`starter/app.js` does not call `cors()`. Cross-origin `fetch('http://localhost:3000/api/v1/users/login')` from the Vite origin will be blocked by the browser. Proxying `/api` keeps requests same-origin during development and matches the mounted path `/api/v1/...` without changing the backend.

**Reuse**

Nothing. There is no existing proxy or `VITE_*` usage.

**Change**

Only Vite config and frontend env. Do not add the `cors` package to Express in this pass.

**Depends on**

Nothing. Do this first so later `fetch` URLs work.

**UNKNOWN**

- Whether you always run the API on 3000 (`PORT` in `starter/config.env` is 3000; override would break the proxy target).
- Exact Vite port if not the default 5173 (not set in `vite.config.js`).

---

## Step 2 — Add a small fetch helper that matches the real user routes

**WHAT**

Create a frontend API module that calls **only** the routes that exist:

- `POST ${VITE_API_BASE_URL}/users/signUp`
- `POST ${VITE_API_BASE_URL}/users/login`

Use native `fetch` (axios is not a dependency). `Content-Type: application/json`. Body must be JSON.

Parse JSON from every response. Treat HTTP 2xx + `status === 'success'` as success when `status` is present. For signup validation failures, the body is `{ message: 'Enter all the required fields' }` **without** `status` — still treat non-OK HTTP as error and surface `message`.

Do **not** add functions for logout, `/me`, refresh, or `GET /api/v1/users`.

**WHERE**

New files, for example:

- `Frontend/src/api/client.js` — `request(path, { method, body, token })`
- `Frontend/src/api/auth.js` — `signUp({ name, email, password, confirmPassword })`, `login({ email, password })`

**WHY**

`userRoutes.js` registers `/signUp` and `/login` on the `/api/v1/users` router. A wrong path such as `/api/v1/users/signup` hits `app.all` in `starter/app.js` and returns 404 `Can't find ... on this server`. Wrong JSON keys never populate `req.body.name` / `confirmPassword` / `email` as the controllers expect.

**Reuse**

None. There is no existing API layer.

**Change**

New files only in this step. Do not call these helpers from UI until Steps 5–6.

**Depends on**

Step 1 (`VITE_API_BASE_URL` and proxy).

---

## Step 3 — Persist the JWT from the JSON body and send it as Bearer

**WHAT**

On successful signup or login, read `response.token` (the field name in both `signUp` and `login` handlers). Store that string in `localStorage` under a dedicated key, e.g. `natoursToken`.

On every authenticated request, set:

```
Authorization: Bearer <token>
```

That matches `protect`:

```js
req.headers.authorization.startsWith('Bearer')
token = req.headers.authorization.split(' ')[1]
```

Do **not** use `credentials: 'include'` as the auth mechanism. The API never sets an auth cookie.

Do **not** use `sessionStorage` unless you explicitly want the session to die when the tab closes; the backend JWT lifetime is `JWT_EXPIRESIN=90d`, which matches **localStorage** better. There is no server-side session store.

**WHERE**

- `Frontend/src/api/client.js` (attach header when a token argument is present)
- A tiny helper e.g. `Frontend/src/api/token.js` (`getToken`, `setToken`, `clearToken`)

**WHY**

`protect` ignores cookies and query params. If the frontend never stores `token` or sends a different header (`x-access-token`, cookie `jwt`, etc.), every protected tour GET will return 401 `"You are not logged in"`.

**Reuse**

None.

**Change**

New storage helpers. Do not invent cookie parsing.

**Depends on**

Step 2.

---

## Step 4 — Add React auth state around the existing router

**WHAT**

Add an `AuthContext` that holds:

- `token` (string or null), initialized from `localStorage` on load
- `isAuthenticated` derived as `Boolean(token)`
- `login(email, password)` → call API `login`, then `setToken`
- `signup({ name, email, password, confirmPassword })` → call API `signUp`, then `setToken`
- `logout()` → `clearToken()` and set `token` to null
- `loading` / `error` for in-flight auth requests

After **login**, do not expect `data.user`. You may keep `user: null` or only `{ id }` if you decode the JWT payload `id` field from `signToken`. Displaying `name` / `email` after login is **UNKNOWN — needs verification / not available from the API** without a new backend endpoint (do not add one in this integration).

After **signup**, you may store a sanitized copy of `data.user` (strip `password` and `confirmPassword` if present). That snapshot will be missing after a later login-only session unless you keep it in localStorage yourself (optional; not required for “logged in”).

Wrap the tree in `Frontend/src/main.jsx` **or** inside `App.jsx` **outside** `Routes` but inside `Router` if you need `useNavigate` in the provider.

**WHERE**

- New `Frontend/src/context/AuthContext.jsx` (or `Frontend/src/auth/AuthProvider.jsx`)
- `Frontend/src/main.jsx` and/or `Frontend/src/App.jsx`

**WHY**

`MenuDrawer`, login/signup pages, and a route guard all need the same token. There is no existing store. Without this, each page would re-read storage inconsistently.

**Reuse**

`react-router-dom` already in `Frontend/package.json`. Use `useNavigate` after success.

**Change**

Provider wrapper only. Do not alter trek page data loading.

**Depends on**

Steps 2 and 3.

---

## Step 5 — Signup page that posts the four fields `signUp` actually reads

**WHAT**

Add a `/signup` route and a form whose submit handler sends:

```json
{
  "name": "<string>",
  "email": "<string>",
  "password": "<string>",
  "confirmPassword": "<string>"
}
```

to `POST /api/v1/users/signUp`.

Do **not** send `username`, `passwordConfirm`, or `password_confirmation`. `signUp` checks `req.body.confirmPassword`. Mongoose also validates `confirmPassword === password` (`userModel.js`). Client-side you can disable submit unless the two password fields match, to avoid a 400 validation error.

Minimum password length on the schema is **8**. Email must pass `validator.isEmail`. Duplicate email will not be a clean 400 in development.

On **201**, read `token`, save it (Step 3), update context (Step 4), navigate to `/` or `/treks`.

Show `message` from the JSON body on failure. Show a loading state on the submit button.

Keep layout minimal: existing type scale and `.menu-auth-btn` for the submit control. Do not restyle the marketing site.

**WHERE**

- New `Frontend/src/components/SignupPage.jsx` (or `pages/SignupPage.jsx`)
- `Frontend/src/App.jsx` — `<Route path="/signup" element={<SignupPage />} />`

**WHY**

There is no signup UI. The backend will not create a user unless those four keys are present.

**Reuse**

- `AuthContext.signup`
- CSS classes `.menu-auth-btn` in `Frontend/src/index.css`
- `BrowserRouter` / `Routes` already in `App.jsx`

**Change**

New page + one route. Add only enough CSS to make a simple form readable if existing classes are insufficient (e.g. reuse `.text-body`, `.hero-nav` spacing). Do not redesign Hero/Treks.

**Depends on**

Steps 1–4.

---

## Step 6 — Login page that posts `{ email, password }` and does not expect a user object

**WHAT**

Add a `/login` route. Submit:

```json
{ "email": "<string>", "password": "<string>" }
```

to `POST /api/v1/users/login`.

On **200**, persist `token` only (`login` does not return `data.user`). Navigate away.

Error handling that matches this controller/error stack:

| Situation | Likely HTTP | Body |
| --- | --- | --- |
| Missing email or password | 400 | `message`: `"Please provide email and password"` |
| Wrong password, user exists | 401 | `message`: `"incorrect email or password"` |
| Email not in Mongo | **500** in development | `message`/`stack` from crash on `user.correctPassword` |
| Invalid JSON / network | fetch throw | no body |

Do **not** tell the user only “invalid credentials” for 500; show the server `message` or a generic “Login failed” plus the status code so the null-user crash is visible during integration.

Link to `/signup` from this page.

**WHERE**

- New `Frontend/src/components/LoginPage.jsx`
- `Frontend/src/App.jsx` — `<Route path="/login" element={<LoginPage />} />`

**WHY**

`login` destructures `email` and `password` only. A form that posts `username` will always 400. A client that waits for `data.user` after login will hang or look logged-out.

**Reuse**

Same as Step 5: context, `.menu-auth-btn`, router.

**Change**

New page + route. No backend edits to “fix” the unknown-email 500.

**Depends on**

Steps 1–4. Can be done in parallel with Step 5 after the API helper exists.

---

## Step 7 — Replace the dead `#login` link and add logout + a home entry point

**WHAT**

In `Frontend/src/components/MenuDrawer.jsx`, change the footer control from `<a href="#login">` to React Router `Link` (or `NavLink`) to `/login`, and add a `/signup` link. When `isAuthenticated`, show a **Logout** control that calls `logout()` from context (clears `localStorage` and state). Do not `POST` a logout URL; none exists.

`MenuDrawer` is only mounted on treks pages. Home `Hero.jsx` never shows it, so users on `/` cannot reach login today. Add a `Link` to `/login` (and logout when authenticated) in `Hero.jsx` and/or `HeaderNavigation.jsx` — a small existing-header addition, not a new design system.

Leave `#profile`, `#bookings`, and `#wishlist` as non-functional hashes **or** point “Profile” at a stub `/account` from Step 8. Do not implement bookings or wishlist.

**WHERE**

- `Frontend/src/components/MenuDrawer.jsx` (auth footer, ~lines 242–248)
- `Frontend/src/components/Hero.jsx` and/or `Frontend/src/components/HeaderNavigation.jsx`
- `Frontend/src/components/TreksPage.jsx` / `TrekDetailPage.jsx` only if they need to pass nothing extra (context is global)

**WHY**

`#login` never hits Express. Without a home CTA, the primary landing page cannot start auth.

**Reuse**

Existing `menu-auth-btn` markup and `LogInIcon` in `MenuDrawer.jsx`. `Link` from `react-router-dom` (already used in `TreksPage.jsx`).

**Change**

`href="#login"` → real routes; conditional logout vs login label. Do not restyle the drawer.

**Depends on**

Steps 4–6 (routes and `logout()` must exist).

---

## Step 8 — Guard only frontend routes that should require a token

**WHAT**

Add a `ProtectedRoute` component: if `!token`, `<Navigate to="/login" replace />`; otherwise render `children` or `<Outlet />`.

Use it for a **new** stub page such as `/account` (optional “you are logged in” + a verify button for Step 9). Do **not** wrap `/`, `/treks`, or `/treks/:slug`: those currently render static `treksData` and are public in the UI.

`GET /api/v1/tours` is already protected **on the server**. That is separate from React routing.

**WHERE**

- New `Frontend/src/components/ProtectedRoute.jsx`
- `Frontend/src/App.jsx` — wrap the stub route only
- Optional stub `Frontend/src/components/AccountPage.jsx`

**WHY**

There are no route guards today. Guarding the catalog would hide content that is already shown without a token. Guarding a small `/account` (or future bookings) matches “logged-in area” without changing trek UX.

**Reuse**

`Navigate` from `react-router-dom`. `useAuth()` from Step 4.

**Change**

New wrapper + one optional route. Do not convert `MenuDrawer` hash links into full product pages.

**Depends on**

Steps 4 and 6 (redirect target `/login`).

---

## Step 9 — Send the stored JWT on a real `protect`ed request

**WHAT**

Add `getTours()` (or a one-off `verifyAuth()`) in `Frontend/src/api/` that:

```
GET /api/v1/tours
Authorization: Bearer <natoursToken>
```

This is the endpoint `tourRoutes.js` already wraps with `authController.protect` then `tourController.getAllTours`.

Call it from `/account` (or a temporary button) to confirm:

- With token: not 401 `"You are not logged in"`
- Without token / after logout: 401
- Tampered token: JWT verify failure (in development, `sendErrorDev` returns the raw error object; production code **intends** `"Invalid token"` but `errorController.js` references `HandleJWTError` / `JWTExpiredError` with inconsistent names — UNKNOWN what production actually returns)

On 401, call `logout()` and redirect to `/login`.

Do **not** replace `Frontend/src/data/treks.js` rendering with this response. Tour JSON shape vs frontend `treksData` is a later task.

**WHERE**

- `Frontend/src/api/tours.js` (or extend `client.js`)
- Stub `/account` from Step 8

**WHY**

Login that only stores a string is incomplete until `protect` accepts it. This is the authenticated API path that already exists.

**Reuse**

`client.js` Bearer helper from Step 3. Existing `GET /` tours controller. Static trek UI unchanged.

**Change**

One GET helper + a place to invoke it. No changes to `tourController.js` or `tourRoutes.js`.

**Depends on**

Steps 1, 3, 4, 6, 8.

---

## Step 10 — Manually verify the contract end-to-end

**WHAT**

With `starter` running (`npm run dev` in `starter/`, Mongo connected) and `Frontend` `npm run dev` (proxy from Step 1):

1. Open `/signup`, submit four valid fields, confirm Network: `POST /api/v1/users/signUp` **201**, `token` in JSON, `natoursToken` in Application → Local Storage.
2. Log out: token key gone; `/account` redirects to `/login`.
3. Log in with the same email/password: `POST /api/v1/users/login` **200**, `{ status, token }` only.
4. Refresh the browser: still authenticated (token re-read in Step 4).
5. From `/account`, `GET /api/v1/tours` with Bearer succeeds (not 401).
6. Wrong password: **401** `"incorrect email or password"`.
7. Unknown email: expect **500** until the backend null-check is fixed (do not fix it in this pass).
8. Empty fields: signup **400** `"Enter all the required fields"`; login **400** `"Please provide email and password"`.
9. Stop the proxy / call `http://localhost:3000` from the Vite origin: browser CORS failure — confirms why Step 1 exists.
10. Confirm `bcrypt` loads (signup 201). If Node cannot resolve `bcrypt`, fix **install location** only if you later allow dependency work; it is listed at repo root, not in `starter/package.json`. UNKNOWN until you run it.

**WHERE**

Browser + DevTools against this repo’s two servers. No new test files required (`starter` has no auth tests).

**WHY**

The frontend was generated; this step proves the field names, path case (`signUp`), and Bearer header against **your** controllers.

**Reuse**

Steps 1–9.

**Change**

Only bugfixes in the **frontend** files created in Steps 1–9 (wrong URL, wrong JSON key, missing header). Do not “fix” `authController.login` null user, `passwordConfirm` vs `confirmPassword`, `restrictTo` `roles`, or `errorController` JWT handler names unless you later explicitly allow backend edits.

**Depends on**

Steps 1–9.

---

# Files That Will Likely Need Changes

### Frontend

- `Frontend/vite.config.js` — add `/api` proxy to `http://localhost:3000`
- `Frontend/.env` (new) — `VITE_API_BASE_URL=/api/v1`
- `Frontend/src/api/client.js` (new) — `fetch` wrapper, JSON, Bearer header
- `Frontend/src/api/auth.js` (new) — `signUp` and `login` matching `userRoutes.js`
- `Frontend/src/api/token.js` (new) — localStorage `natoursToken`
- `Frontend/src/api/tours.js` (new) — `GET /api/v1/tours` with Bearer (proof request)
- `Frontend/src/context/AuthContext.jsx` (new) — token state, login, signup, logout
- `Frontend/src/main.jsx` — wrap with `AuthProvider`
- `Frontend/src/App.jsx` — routes `/login`, `/signup`, optional `/account` + `ProtectedRoute`
- `Frontend/src/components/LoginPage.jsx` (new) — `{ email, password }` form
- `Frontend/src/components/SignupPage.jsx` (new) — `{ name, email, password, confirmPassword }` form
- `Frontend/src/components/ProtectedRoute.jsx` (new) — redirect if no token
- `Frontend/src/components/AccountPage.jsx` (new, optional) — stub + verify GET
- `Frontend/src/components/MenuDrawer.jsx` — `#login` → `/login`; logout when authenticated
- `Frontend/src/components/Hero.jsx` / `HeaderNavigation.jsx` — login/logout entry on `/`
- `Frontend/src/index.css` — only if the new forms need minimal input styles; prefer existing classes

### Backend

- `starter/controllers/authController.js` — **no modification** for this integration (contract to consume)
- `starter/routes/userRoutes.js` — **no modification**
- `starter/models/userModel.js` — **no modification**
- `starter/app.js` — **no modification** (no CORS in this pass; Vite proxy instead)
- `starter/controllers/errorController.js` — **no modification**
- `starter/routes/tourRoutes.js` — **no modification** (`protect` already on GET tours)
- `starter/controllers/userController.js` — **no modification** (not Mongo auth)

### Configuration / Environment

- `starter/config.env` — already has `JWT_SECRET`, `JWT_EXPIRESIN`, `PORT`, `NODE_ENV`. **No change** for frontend integration. Do not copy secrets into the frontend.
- `Frontend/.env` — add `VITE_API_BASE_URL=/api/v1`
- `Frontend/vite.config.js` — proxy `/api` → `http://localhost:3000`
- Repo-root `package.json` vs `starter/package.json` — `bcrypt` location. UNKNOWN — needs verification at runtime; do not move packages unless signup fails to start.

---

# What NOT To Change

- Do not add cookies, refresh tokens, sessions, or Passport.
- Do not add `POST /logout`, `GET /me`, or forgot-password routes.
- Do not change `signToken`, `protect`, `signUp`, or `login` request/response shapes.
- Do not switch `protect` to read cookies.
- Do not add `cors` unless you later drop the Vite proxy for a separate origin (then it would be required).
- Do not use or “fix” `userController.js` JSON file CRUD as authentication.
- Do not replace `Frontend/src/data/treks.js` (or FeaturedTours / TreksPage / TrekDetailPage data) with API tours in this pass.
- Do not redesign Hero, MenuDrawer layout, or marketing sections; only wire links and add simple auth pages.
- Do not implement real Profile / Bookings / Wishlist behind `#profile` / `#bookings` / `#wishlist` except an optional auth stub.
- Do not change `restrictTo` / `req.user.roles` vs `role` (admin delete only).
- Do not change Mongoose schema field names to match a different frontend (`passwordConfirm` vs `confirmPassword`).
- Do not add axios unless you explicitly want a new dependency; `fetch` is enough.
- Do not commit `starter/config.env` secrets into frontend files.

---

# Definition of Done

Once the 10 steps are implemented, this is the checklist for **this** architecture (JWT in JSON + Bearer + Vite proxy + client-only logout):

- **Signup:** `POST /api/v1/users/signUp` with `{ name, email, password, confirmPassword }` returns 201, `token` stored, UI treated as authenticated.
- **Login:** `POST /api/v1/users/login` with `{ email, password }` returns 200 `{ status, token }`; UI authenticated without requiring a user object.
- **Persistence:** refresh keeps `natoursToken`; `AuthContext` rehydrates; `isAuthenticated` is true.
- **Logout:** token removed locally; UI shows Login; no backend logout call.
- **Protected frontend routes:** `/account` (or whichever route you wrapped) redirects to `/login` when logged out; `/` and `/treks` remain public static pages.
- **Authenticated API requests:** `GET /api/v1/tours` with `Authorization: Bearer <token>` is not 401 `"You are not logged in"`.
- **Invalid / missing login fields:** 400 `"Please provide email and password"` shown in the login form.
- **Wrong password (existing user):** 401 `"incorrect email or password"` shown.
- **Unknown email:** currently likely **500** (null `user.correctPassword`); form must not hang; treat as login failure. UNKNOWN until observed in your environment.
- **Signup missing fields:** 400 `"Enter all the required fields"`.
- **Expired / invalid JWT:** `GET /api/v1/tours` fails; frontend clears token and sends the user to `/login`. Exact production error strings are UNKNOWN because `errorController.js` JWT branches are inconsistent and `NODE_ENV` is `development`.
- **Home + treks navigation:** `/login` and `/signup` reachable; `#login` is no longer the only “auth” control.
- **CORS in local dev:** login/signup succeed via `/api` proxy without adding Express CORS.
- **Secrets:** JWT secret never sent to or stored by the frontend; only the signed token string is stored.
