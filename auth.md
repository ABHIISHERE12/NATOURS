Natours Authentication Integration Document

Deliverable only: create [AUTH_FRONTEND_BACKEND_INTEGRATION.md](AUTH_FRONTEND_BACKEND_INTEGRATION.md) at the repo root. Do not change backend, frontend app code, UI, or auth logic until you implement later from that document.

What the code actually does

Backend authentication flow (verified)

Mounted in [starter/app.js](starter/app.js): app.use('/api/v1/users', userRouter) with express.json() only. No cors package, no cookie-parser, no res.cookie.

Routes in [starter/routes/userRoutes.js](starter/routes/userRoutes.js):





POST /api/v1/users/signUp → authController.signUp



POST /api/v1/users/login → authController.login



No logout, forgot-password, reset, update-password, or /me route

Signup ([starter/controllers/authController.js](starter/controllers/authController.js) signUp): requires req.body.name, email, password, confirmPassword. Missing any → 400 { message: 'Enter all the required fields' } (no JSend status field). Creates Mongo user with those four fields. Signs JWT with signToken(newUser._id). 201 { status: 'success', token, data: { user: newUser } }.

Login: { email, password }. Missing either → AppError 400 "Please provide email and password". Then User.findOne({ email }).select('+password') and immediately user.correctPassword(...). If email is unknown, user is null → likely 500, not 401 (crash before the if (!user || !correct) check). Success → 200 { status: 'success', token } — no user object.

JWT: jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRESIN }). Env in [starter/config.env](starter/config.env): JWT_SECRET, JWT_EXPIRESIN=90d, PORT=3000. No refresh token. No cookie. Stateless JWT in JSON body.

Protect ([authController.protect](starter/controllers/authController.js)): token only from Authorization: Bearer <token>. Missing → 401 "You are not logged in". Invalid JWT → global handler (dev: raw error; prod intends "Invalid token"). Expired → prod intends "Your token has expired ! Please log in again " (handler name JWTExpiredError vs library TokenExpiredError is a backend quirk). Used on [starter/routes/tourRoutes.js](starter/routes/tourRoutes.js): GET/PATCH /api/v1/tours, GET /api/v1/tours/:id, DELETE also restrictTo('admin').

Password: Mongoose bcrypt.hash in [starter/models/userModel.js](starter/models/userModel.js). Schema field is confirmPassword; pre-save sets this.passwordConfirm = undefined (does not clear confirmPassword). select: false on password does not strip password from the created signup document in the JSON response.

Not auth: [starter/controllers/userController.js](starter/controllers/userController.js) reads static [starter/dev-data/data/users.json](starter/dev-data/data/users.json) — not Mongo User. Do not use GET /api/v1/users as “current user”.

Tests: [starter/package.json](starter/package.json) "test": "echo \"Error: no test specified\"". No auth tests.

CORS: none. Browser localhost:5173 → localhost:3000 will fail unless a Vite proxy (frontend-only) or CORS is added later.

bcrypt: required in the user model; listed in repo-root [package.json](package.json), not in starter/package.json. UNKNOWN whether cd starter && npm install installs it.

Frontend authentication flow (verified)

There is no authentication implementation.





[Frontend/src/App.jsx](Frontend/src/App.jsx): /, /treks, /treks/:slug only. No /login or /signup.



No AuthContext, no hooks, no fetch/axios API layer, no VITE_* env, no token storage.



[Frontend/src/components/MenuDrawer.jsx](Frontend/src/components/MenuDrawer.jsx) (used on Treks + Trek detail only): href="#login" “Login / Sign Up”. Home [Hero.jsx](Frontend/src/components/Hero.jsx) uses [HeaderNavigation.jsx](Frontend/src/components/HeaderNavigation.jsx) and does not mount MenuDrawer — no login entry on /.



Trek UI data is static [Frontend/src/data/treks.js](Frontend/src/data/treks.js), not GET /api/v1/tours.



[Frontend/package.json](Frontend/package.json): react, react-router-dom, vite — no axios.



[Frontend/vite.config.js](Frontend/vite.config.js): no proxy.

Integration gaps





Frontend has no login/signup forms; backend expects specific JSON bodies and paths (/signUp camelCase, not /signup).



Login returns token only; no /me; JWT payload is only { id }. Displaying name/email after login is not possible from the API without a backend change (out of scope). Persist token (+ optional signup user snapshot).



No logout endpoint → client deletes stored token.



No CORS → use Vite server.proxy to /api → http://localhost:3000 so the frontend never needs a backend CORS change.



Protected tour GETs need Authorization: Bearer; the catalog UI does not need to switch off static treks.js for this auth-only task.



#login / #profile / #bookings / #wishlist are hashes, not routes.

Intended flow after integration (matches this backend)

Frontend Login form
→ POST /api/v1/users/login  { email, password }  (via Vite proxy)
→ authController.login
→ Mongo User + bcrypt compare
→ JWT in JSON { status, token }
→ frontend saves token (localStorage recommended; backend does not set cookies)
→ React auth state (isAuthenticated = Boolean(token))
→ later API calls: Authorization: Bearer <token>
→ GET /api/v1/tours (protect) as the authenticated-request proof
→ Logout: clear token locally (no POST logout exists)

Signup is the same path with POST /api/v1/users/signUp and { name, email, password, confirmPassword }, then store token (and optionally data.user minus password).



The markdown file’s 10 steps (to write verbatim in the doc)

Each step will include WHAT / WHERE / WHY / reuse / change / dependency, with exact paths and payloads from this analysis.





Dev wiring without CORS — [Frontend/vite.config.js](Frontend/vite.config.js) proxy /api → http://localhost:3000; [Frontend/.env](Frontend/.env) VITE_API_BASE_URL=/api/v1 (or empty + relative /api/v1). Do not put secrets in frontend env. Depends on: nothing.



API helper — new e.g. [Frontend/src/api/auth.js](Frontend/src/api/auth.js) + thin request(): POST .../users/signUp and POST .../users/login; parse { status, token, data? } and error { message }. Reuse nothing (no existing client). Do not invent /logout or /me.



Token persistence — localStorage key (e.g. natoursToken); read on load; attach Authorization: Bearer. Backend has no cookies — do not use credentials: 'include' as the auth mechanism. JWT only in JSON.



Auth React state — new AuthContext wrapping [Frontend/src/main.jsx](Frontend/src/main.jsx) / [App.jsx](Frontend/src/App.jsx): token, login, signup, logout (clear storage). After login, user profile fields are UNKNOWN unless taken from signup response.



Signup UI + submit — new page/route /signup; fields name, email, password, confirmPassword (not passwordConfirm / username). Reuse .menu-auth-btn / existing CSS in [Frontend/src/index.css](Frontend/src/index.css). Register route in App.jsx.



Login UI + submit — /login; body { email, password }. Handle 400 message, 401 "incorrect email or password", and 500 when email does not exist (backend null dereference). Do not expect data.user on login.



Wire navigation — change MenuDrawer #login to Link /login (and signup). Add login access from home (Hero / HeaderNavigation) because / currently has no auth CTA. Logout button when token present. #profile / #bookings / #wishlist: either leave as-is or guard later — do not build those features.



Frontend route guard — small ProtectedRoute for any route that should require a token (recommend one test route such as a stub /account, or only guard future booking UI). GET /api/v1/tours is already server-protected; static /treks can stay public. Match product: catalog is currently public static data.



Authenticated API request — helper that GETs /api/v1/tours with Bearer (can be a temporary verify call or a tiny debug/status in account page). Do not replace [treks.js](Frontend/src/data/treks.js) in this auth-only pass. 401 → clear token + redirect login.



Manual verification — signup 201 + token stored; login 200; refresh keeps session; logout clears token; Bearer on protected tour GET; invalid password; expired/tampered token; missing CORS if proxy skipped. Note backend bugs as do not fix unless you later allow backend edits.

Then sections: Files That Will Likely Need Changes (frontend vs backend “no modification” vs env), What NOT To Change (tour UI, userController JSON CRUD, restrictTo, JWT signing algorithm, Mongo schema as source of truth), Definition of Done tailored to JWT-in-body + client logout + Vite proxy.

Uncertainties to label UNKNOWN in the doc: bcrypt install path; exact Vite default port if not 5173; whether password appears in signup JSON in their running mongoose version; production JWT error names; whether they will run API on 3000.

Constraint

After you approve this plan, the only write is AUTH_FRONTEND_BACKEND_INTEGRATION.md. No other files